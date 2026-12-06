# A350-900 nose and flight-deck exterior: reverse-engineered geometry

The functions below are implemented in `site/js/nose-geometry.js` and used by
`site/js/a350.js` (fuselage) and `site/js/flightdeck-ext.js` (mask, panes, fittings).

![Model views](captures/nose-reverse-engineering.png)

## Frame

| Symbol | Meaning |
|---|---|
| `u` | distance aft of the nose tip, metres (0 at the tip) |
| `y` | height above the axis of the constant fuselage section |
| `z` | lateral offset, positive toward the right wing |
| `R_W`, `R_H` | half-width 2.98 m and half-height 3.045 m of the constant section (5.96 × 6.09 m) |

## Method

1. **Side profile.** An orthographic side render of the nose (white background) was thresholded
   column by column. The top and bottom silhouette lines were scaled so that the constant section
   measures 6.09 m, then fitted by non-linear least squares with a soft-L1 loss. The tip region
   was weighted ×4. The fit was constrained to keep the tip round (`q ≥ 1.6`) and the curvature
   continuous at the join with the constant section (`p ≥ 2`).
2. **Front view.** A near-orthographic front render (about 3 % perspective between the mask and
   the widest section) was thresholded for the black mask. The left and right halves agree within
   1 px. The window frames were located as light rim lines inside the mask.
3. **Plan view.** No reference shows the plan, so the half-width curve was solved from both views
   together. The frames between panes must land on the same skin points whether they are read on
   the side view `(u, y)` or on the front view `(z, y)`. Four such constraints are met within 4 cm.
4. **Close-ups.** Front and three-quarter photographs gave the corner radii, post widths, wiper
   park position, sensor plates and radome joint.

## Nose: three superellipse curves

Every curve uses the same quadrant shape:

```
S(u; L, p, q) = (1 − (1 − u/L)^p)^(1/q)     for 0 ≤ u ≤ L,   1 beyond L
```

`p` sets how long the curve stays near full size before `L`. `q` sets how blunt the tip is.

The three lines of the nose are:

```
crown(u) = tip + (R_H − tip)·S(u; 9.721, 2.0, 1.6) + f(u)·A·g·exp(−g²),   g = (u − 2.725)/2.0
keel(u)  = tip − (R_H + tip)·S(u; 7.964, 2.92, 1.6)
plan(u)  = R_W·S(u; 12.0, 2.15, 1.25)

tip = −1.654 m        A = 0.587 m        f(u) = min(1, u/0.6)²
```

The derivative-of-Gaussian term `A·g·exp(−g²)` reproduces the windshield break: the windshield
line is steeper than the crown on either side of it.

The cross-section at station `u` is an ellipse through the crown, keel and half-width:

```
h  = (crown − keel)/2
cy = (crown + keel)/2
w  = plan + (h − plan)·exp(−(u/1.6)²)
```

The last term rounds the radome tip into a near body of revolution. The nose meets the constant
section at `u = 12.0 m`.

**Fit quality.** Median residuals are 1 cm on the keel and 3 cm on the crown. The tip sits at 23 %
of the fuselage height (the drooped A350 nose).

## Mask

In front view, the mask is bounded by two even polynomials of `z`. Each is a least-squares fit on
18 stations with an RMS error of 6 mm:

```
top(z)    = 1.1669 + 0.0861 z² − 0.0344 z⁴ − 0.0085 z⁶      0 ≤ z ≤ 1.50
bottom(z) = 0.3475 + 0.2668 z² − 0.2265 z⁴ + 0.0431 z⁶      0 ≤ z ≤ 1.72
```

The shape follows from these curves:

- The top is almost level and droops only at the outer ends.
- The bottom rises to a crest at `z ≈ 0.85 m`, then falls. This gives the "sunglasses" shape.

Beyond the front-view stations the skin faces sideways, so the aft cap is defined on the side view
through `(u, y)`: (3.98, 1.02), (4.20, 0.84), (4.25, 0.62), (4.16, 0.40), (3.98, 0.27).

## Panes (right side; the left side is mirrored)

Corners are `[view, a, y, r]`. View `F` gives `a = z` (front view) and view `S` gives `a = u`
(side view). `r` is the fillet radius. All values are in metres.

| Pane | Corners |
|---|---|
| Windshield | F(0.11, 1.10, 0.07) · F(0.88, 1.08, 0.12) · F(1.02, 0.50, 0.12) · F(0.12, 0.45, 0.07) |
| Side window 1 (opening) | F(1.03, 1.06, 0.06) · F(1.34, 1.04, 0.12) · F(1.58, 0.42, 0.12) · F(1.14, 0.47, 0.08) |
| Side window 2 (D-shaped) | F(1.46, 1.02, 0.06) · S(3.78, 0.99, 0.18) · S(4.10, 0.67, 0.22) · S(3.96, 0.36, 0.16) · F(1.63, 0.38, 0.06) |

The posts between panes are 0.22 m at the centre (frame to frame) and about 0.11 m between the
windshield and side window 1.

## Fittings

| Element | Position |
|---|---|
| Wipers | pivot F(±0.20, 0.36), parked tip F(±0.66, 0.43), along the lower windshield frame |
| Upper probes (3) | F(0.42, −0.28), F(0, −0.30), F(−0.38, −0.28), forward-facing |
| Pitot probes | F(±1.47, −0.72) and F(±1.47, −1.08); one more at F(1.31, −1.86), right side only |
| Sensor plates | F(±1.55, −0.12): 0.17 m flush disc inside a 0.38 m dashed red square |
| Radome joint | ring at constant station u = 1.35 m |

## Projection onto the skin

- **Front anchor `(z, y)`.** The skin point is found by bisection on `u`. It is the smallest `u`
  whose section ellipse contains `(y, z)`.
- **Side anchor `(u, y)`.** The skin point is `z = w·√(1 − ((y − cy)/h)²)`.

Outlines are then rounded and gridded in `(X, y)`, where `X` is the azimuth around a point inside
the flight deck at `u = 5.4 m`, multiplied by 0.035 m/°. Each grid vertex is cast back onto the
skin with a horizontal ray and lifted along the surface normal:

| Surface | Lift above the skin |
|---|---|
| Mask | 2 cm |
| Frames | 3.8 cm |
| Glass | 5.2 cm |

The mask is gridded in columns of constant `X`, because rows of constant `y` cross its rising and
falling bottom edge four times.
