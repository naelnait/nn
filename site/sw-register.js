// Registers the offline cache when the site is served from its own origin (https or localhost).
// Inside sandboxed frames service workers are unavailable: registration then fails silently.
if ("serviceWorker" in navigator && /^https:|^http:\/\/localhost|^http:\/\/127\./.test(location.href)) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
