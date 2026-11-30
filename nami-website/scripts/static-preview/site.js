// Static preview behaviour: page top and mobile menu.
// Photo viewer and booking come from public/js/nami.js, as on the site.
(function () {
  // Open every page at its top. In a framed preview the viewer keeps its own
  // scroll position across pages, so ask it to bring this page's top (or the
  // linked section) into view. The viewer can resize or restore its scroll
  // after the page has loaded, so repeat a few times until the reader scrolls.
  try { history.scrollRestoration = "manual"; } catch (e) {}
  var framed = window.top !== window;
  var moved = false;

  // Switching language keeps your place: remember the section at the top of
  // the screen, then open the other language at that same section.
  var SPOT = "nami-lang-spot";
  function spotNow() {
    var best = null, bestTop = 0, above = null, aboveTop = -1e9;
    document.querySelectorAll("#main [id]").forEach(function (el) {
      var t = el.getBoundingClientRect().top;
      if (t >= 0 && t < window.innerHeight * 0.6 && (!best || t < bestTop)) { best = el; bestTop = t; }
      if (t < 0 && t > aboveTop) { above = el; aboveTop = t; }
    });
    if (!best && above) { best = above; bestTop = aboveTop; }
    return best ? { id: best.id, off: Math.round(bestTop) } : { id: "", off: 0 };
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest('nav[aria-label="Language / 言語"] a');
    if (!a) return;
    var s = spotNow();
    try { sessionStorage.setItem(SPOT, JSON.stringify({ id: s.id, off: s.off, y: window.scrollY, t: Date.now() })); } catch (err) {}
    var h = a.getAttribute("href") || "";
    if (h.indexOf("#page=") === 0 && s.id) a.setAttribute("href", h.replace(/&(at|off)=[^&]*/g, "") + "&at=" + encodeURIComponent(s.id) + "&off=" + s.off);
  }, true);
  var spot = null;
  try {
    spot = JSON.parse(sessionStorage.getItem(SPOT) || "null");
    sessionStorage.removeItem(SPOT);
    if (spot && Date.now() - spot.t > 15000) spot = null;
  } catch (e) {}
  if (!spot && window.NAMI_AT) spot = { id: window.NAMI_AT, off: window.NAMI_OFF || 0, y: 0 };
  function toSpot() {
    if (moved) return;
    var el = spot.id && document.getElementById(spot.id);
    if (el) {
      if (framed) { try { el.scrollIntoView({ block: "start", behavior: "instant" }); } catch (e) { el.scrollIntoView(true); } window.scrollBy(0, -spot.off); }
      else window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - spot.off));
    } else window.scrollTo(0, spot.y || 0);
  }

  function toTop() {
    if (moved) return;
    if (spot) return toSpot();
    var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body && (document.body.scrollTop = 0);
    }
    if (framed || target) {
      try { (target || document.documentElement).scrollIntoView({ block: "start", behavior: "instant" }); }
      catch (e) { (target || document.documentElement).scrollIntoView(true); }
    }
  }
  ["wheel", "touchmove", "keydown"].forEach(function (t) {
    window.addEventListener(t, function () { moved = true; }, { once: true, passive: true });
  });
  toTop();
  document.addEventListener("DOMContentLoaded", toTop);
  window.addEventListener("load", toTop);
  window.addEventListener("pageshow", toTop);
  [100, 300, 700, 1200].forEach(function (ms) { setTimeout(toTop, ms); });

  var menu = document.getElementById("mobile-menu");
  var openBtn = document.querySelector('[aria-controls="mobile-menu"]');
  var closeBtn = menu && menu.querySelector('[aria-label="Close menu"]');
  function setMenu(o) { if (!menu) return; menu.hidden = !o; openBtn && openBtn.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; }
  openBtn && openBtn.addEventListener("click", function () { setMenu(true); });
  closeBtn && closeBtn.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

})();
