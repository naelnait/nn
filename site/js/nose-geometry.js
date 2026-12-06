// A350-900 nose and flight-deck exterior: geometry reverse-engineered from reference images.
//
// Frame used throughout this file (metres):
//   u  distance aft of the nose tip (0 at the tip, positive toward the tail)
//   y  height above the fuselage axis (the axis of the constant section)
//   z  lateral offset, positive toward the right wing
// The model in a350.js maps a point (u, y, z) to THREE coordinates (-u, y, z).
//
// Sources and how each number was obtained
//   Side profile    an orthographic side render of the A350 XWB nose (white background). The
//                   silhouette was extracted column by column (luminance threshold), scaled so the
//                   constant section measures 6.09 m, then fitted by least squares (soft-L1 loss,
//                   tip region weighted x4; q >= 1.6 keeps the radome tip round, p >= 2 keeps the
//                   curvature continuous where the nose meets the constant section).
//                   Median residuals: keel 1 cm, crown 3 cm.
//   Front view      a near-orthographic front render (long focal length, about 3 % perspective
//                   between the mask and the widest section). The mask was extracted by
//                   thresholding the black paint column by column, mirrored halves agree within 1 px.
//                   Window frames were located as light rim lines inside the mask.
//   Close-ups       front and three-quarter photographs, used for the corner radii, post widths,
//                   wiper park position, sensor plates and the radome joint.
// The plan-view (width) curve cannot be seen in either view, so it was solved from the two views
// together: the frames between the panes must land at the same skin points whether they are read
// on the side render (u, y) or on the front render (z, y). Four such constraints are met within 4 cm.

export const FUSE = { RW: 5.96 / 2, RH: 6.09 / 2 };

// Superellipse quadrant used for every nose curve:
//   S(u; L, p, q) = (1 - (1 - u/L)^p)^(1/q)  for 0 <= u <= L, and 1 beyond L.
// S rises from 0 at the tip to 1 at u = L with zero slope there, so each curve blends tangentially
// into the constant section. p controls how long the curve stays flat before L (larger p = blunter
// shoulder), q controls the bluntness at the tip (larger q = rounder tip). With p >= 2 the
// curvature is also continuous at u = L, so no shading crease marks the join.
export function superellipse(u, L, p, q) {
  const k = Math.min(1, Math.max(0, u / L));
  return (1 - (1 - k) ** p) ** (1 / q);
}

export const NOSE = {
  length: 12.0, // station where every nose curve has reached the constant section
  tip: -1.654, // height of the nose tip: the A350 nose is drooped, tip at 23 % of the height
  crown: { L: 9.721, p: 2.0, q: 1.6 }, // top line, side view
  // The windshield is steeper than the crown around it. This shows up as an odd "S" correction
  // added to the crown line: A * g * exp(-g^2), g = (u - u0) / s (derivative-of-Gaussian shape).
  windshieldBreak: { A: 0.587, u0: 2.725, s: 2.0 },
  keel: { L: 7.964, p: 2.92, q: 1.6 }, // bottom line, side view
  plan: { L: 12.0, p: 2.15, q: 1.25 }, // half-width, solved from both views
  // Near the tip the radome is close to a body of revolution: the half-width is blended toward
  // the half-height with a Gaussian weight exp(-(u / tipBlend)^2).
  tipBlend: 1.6,
};

// Crown (top), keel (bottom) and half-width of the nose at station u.
export function noseProfile(u) {
  const { tip, crown: c, keel: k, plan: w, windshieldBreak: b } = NOSE;
  const g = (u - b.u0) / b.s;
  const fade = Math.min(1, u / 0.6) ** 2; // the correction vanishes at the tip (part of the fit)
  const bot = tip - (FUSE.RH + tip) * superellipse(u, k.L, k.p, k.q);
  const top = tip + (FUSE.RH - tip) * superellipse(u, c.L, c.p, c.q) + fade * b.A * g * Math.exp(-g * g);
  const plan = FUSE.RW * superellipse(u, w.L, w.p, w.q);
  const round = Math.exp(-((u / NOSE.tipBlend) ** 2));
  const half = plan + ((top - bot) / 2 - plan) * round;
  return { top, bot, w: half };
}

// Elliptical cross-section through the crown, keel and half-width: { w, h, cy }.
export function noseSection(u) {
  const { top, bot, w } = noseProfile(Math.max(0, u));
  return { w: Math.max(w, 1e-4), h: Math.max((top - bot) / 2, 1e-4), cy: (top + bot) / 2 };
}

// ------------------------------------------------------------------ the flight-deck "mask"
// Seen from the front, the black mask is bounded by two even polynomials of the lateral offset z
// (least-squares fit on 18 stations each, RMS 6 mm):
//   top(z)    = 1.1669 + 0.0861 z^2 - 0.0344 z^4 - 0.0085 z^6
//   bottom(z) = 0.3475 + 0.2668 z^2 - 0.2265 z^4 + 0.0431 z^6
// The top is almost level and droops only at the outer ends; the bottom rises to a crest at
// z = 0.85 m and then falls, which gives the mask its "sunglasses" shape. Beyond z = 1.6 m the
// skin faces sideways and the front view no longer resolves the outline, so the aft end of the
// mask is defined on the side view instead: a rounded cap whose aft-most point is u = 4.25 m.
export const MASK = {
  top: [1.1669, 0.0861, -0.0344, -0.0085],
  bottom: [0.3475, 0.2668, -0.2265, 0.0431],
  topEnd: 1.5, // last front-view station of the top line (z, m)
  bottomEnd: 1.72, // last front-view station of the bottom line (z, m)
  cap: [
    ["S", 3.98, 1.02],
    ["S", 4.2, 0.84],
    ["S", 4.25, 0.62],
    ["S", 4.16, 0.4],
    ["S", 3.98, 0.27],
  ],
};
const even = (c, z) => c[0] + c[1] * z ** 2 + c[2] * z ** 4 + c[3] * z ** 6;
export const maskTop = (z) => even(MASK.top, z);
export const maskBottom = (z) => even(MASK.bottom, z);

// ------------------------------------------------------------------ window panes (right side)
// Each pane is a rounded polygon. Corners are anchors on the skin written in the view where they
// were measured: ["F", z, y, r] read on the front view, ["S", u, y, r] read on the side view;
// r is the corner radius in metres. The left side is the mirror image.
//   Windshield   the large forward pane. Inner edge 0.11 m off the centreline (centre post 0.22 m
//                wide at the frames), outer edge leaning out from z 0.88 at the top to 1.02 at the
//                bottom, top 1.08-1.10 m, bottom 0.45-0.50 m.
//   Side window 1  the opening window (sliding, used for evacuation). Frame shared with the
//                windshield is a 0.11 m post; its outer edge leans like the windshield's.
//   Side window 2  the aft pane, D-shaped, its rounded aft edge reaching u = 4.10 m.
export const PANES = {
  windshield: [
    ["F", 0.11, 1.1, 0.07],
    ["F", 0.88, 1.08, 0.12],
    ["F", 1.02, 0.5, 0.12],
    ["F", 0.12, 0.45, 0.07],
  ],
  side1: [
    ["F", 1.03, 1.06, 0.06],
    ["F", 1.34, 1.04, 0.12],
    ["F", 1.58, 0.42, 0.12],
    ["F", 1.14, 0.47, 0.08],
  ],
  side2: [
    ["F", 1.46, 1.02, 0.06],
    ["S", 3.78, 0.99, 0.18],
    ["S", 4.1, 0.67, 0.22],
    ["S", 3.96, 0.36, 0.16],
    ["F", 1.63, 0.38, 0.06],
  ],
};

// ------------------------------------------------------------------ other elements
// Positions read on the photographs, given as front-view anchors (z, y) unless noted.
export const FITTINGS = {
  // two wipers, parked along the lower frame of each windshield, pivot near the centre post
  wipers: { pivot: ["F", 0.2, 0.36], tip: ["F", 0.66, 0.43] },
  // three forward-facing probes under the mask (centre one on the centreline)
  upperProbes: [["F", 0.42, -0.28], ["F", 0, -0.3], ["F", -0.38, -0.28]],
  // pitot probes on each cheek, two above one another, plus a lower one on the right side only
  pitots: [["F", 1.47, -0.72], ["F", 1.47, -1.08]],
  pitotLowRight: ["F", 1.31, -1.86],
  // flush sensor plate (static ports / angle-of-attack) framed by a red dashed "keep clean" square
  sensorPlate: { at: ["F", 1.55, -0.12], size: 0.38, disc: 0.17 },
  // joint between the radome and the fuselage: a ring at constant station
  radomeJoint: 1.35,
};
