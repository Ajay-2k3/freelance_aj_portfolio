(function () {
  var root = document.documentElement;
  root.dataset.siteLoading = "loading";
  // Fail open even when application hydration or a resource fails.
  window.setTimeout(function () {
    root.dataset.siteLoading = "ready";
  }, 4000);
})();
