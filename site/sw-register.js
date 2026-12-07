// Registers the offline cache when the site is served from its own origin (https or localhost).
// Inside sandboxed frames service workers are unavailable: registration then fails silently.
// When a new version takes over, the page reloads once so that it shows the new files.
if ("serviceWorker" in navigator && /^https:|^http:\/\/localhost|^http:\/\/127\./.test(location.href)) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController && !reloaded) {
      reloaded = true;
      location.reload();
    }
  });
  navigator.serviceWorker.register("sw.js").then((r) => r.update()).catch(() => {});
}
