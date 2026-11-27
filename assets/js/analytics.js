(function () {
  if (localStorage.getItem("osawa.analytics.ga4.optout") === "1") return;

  var GA_ID = "G-HCEG8X3DQT";
  var loaded = false;
  var events = ["scroll", "mousemove", "touchstart", "keydown", "click"];

  function loadGA() {
    if (loaded) return;
    loaded = true;
    events.forEach(function (event) { window.removeEventListener(event, loadGA); });

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", GA_ID);
  }

  events.forEach(function (event) { window.addEventListener(event, loadGA, { passive: true }); });

  window.addEventListener("pagehide", function () {
    events.forEach(function (event) { window.removeEventListener(event, loadGA); });
  }, { once: true });
})();
