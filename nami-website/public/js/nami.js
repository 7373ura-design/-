/*
 * NAMI — small enhancements shared by the site and its static preview:
 *  a full-screen photo viewer with swipe ([data-lightbox]),
 *  and copy-to-clipboard buttons ([data-copy])
 * Everything is progressive: without this file the pages still work.
 */
(function () {
  "use strict";

  var isEn = function () {
    return document.documentElement.getAttribute("data-lang") === "en";
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* ------------------------------------------------------- photo viewer */

  var box = null;
  var boxItems = [];
  var boxIndex = 0;
  var boxReturn = null;

  function bigSrc(img) {
    var src = img.currentSrc || img.src;
    // next/image: ask for a large rendition
    return src.indexOf("/_next/image") !== -1 ? src.replace(/([?&])w=\d+/, "$1w=1920") : src;
  }

  function buildBox() {
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo viewer");
    box.innerHTML =
      '<img class="lightbox-img" alt="">' +
      '<p class="lightbox-count" aria-live="polite"></p>' +
      '<button type="button" class="lightbox-btn lightbox-close" aria-label="Close">×</button>' +
      '<button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous photo">‹</button>' +
      '<button type="button" class="lightbox-btn lightbox-next" aria-label="Next photo">›</button>';
    document.body.appendChild(box);

    box.querySelector(".lightbox-close").addEventListener("click", closeBox);
    box.querySelector(".lightbox-prev").addEventListener("click", function () { step(-1); });
    box.querySelector(".lightbox-next").addEventListener("click", function () { step(1); });

    // Swipe left/right to move, swipe down or tap the dark area to close
    var sx = 0, sy = 0, down = false;
    box.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".lightbox-btn")) return;
      down = true; sx = e.clientX; sy = e.clientY;
    });
    box.addEventListener("pointerup", function (e) {
      if (!down) return;
      down = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      else if (dy > 80) closeBox();
      else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && e.target === box) closeBox();
    });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") closeBox();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
  }

  function render() {
    var img = box.querySelector(".lightbox-img");
    var item = boxItems[boxIndex];
    img.src = bigSrc(item);
    img.alt = item.alt || "";
    box.querySelector(".lightbox-count").textContent = boxIndex + 1 + " / " + boxItems.length;
    // preload the neighbour
    var next = boxItems[(boxIndex + 1) % boxItems.length];
    if (next) new Image().src = bigSrc(next);
  }
  function step(d) {
    boxIndex = (boxIndex + d + boxItems.length) % boxItems.length;
    render();
  }
  function openBox(items, i, from) {
    if (!box) buildBox();
    boxItems = items; boxIndex = i; boxReturn = from;
    render();
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
    box.querySelector(".lightbox-close").focus();
  }
  function closeBox() {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
    if (boxReturn) boxReturn.focus();
  }

  function initLightboxes() {
    $$("[data-lightbox]:not([data-ready])").forEach(function (g) {
      g.setAttribute("data-ready", "");
      // Only the marked photos when some are marked, else every image in the group
      var marked = $$("[data-lightbox-item]", g);
      var imgs = marked.length ? marked.map(function (m) { return m.querySelector("img"); }) : $$("img", g);
      imgs.forEach(function (img, i) {
        var t = img.closest("[data-lightbox-item]") || img.parentElement;
        t.setAttribute("role", "button");
        t.setAttribute("tabindex", "0");
        t.setAttribute("aria-label", (isEn() ? "Open photo " : "写真を開く ") + (i + 1));
        t.style.cursor = "zoom-in";
        t.addEventListener("click", function () { openBox(imgs, i, t); });
        t.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBox(imgs, i, t); }
        });
      });
    });
  }

  /* ------------------------------------------------------- chat buttons */

  // On a phone, open the app itself (LINE add-friend, WhatsApp chat); if it
  // doesn't open, fall back to the web link, which also opens the app when
  // installed. On a computer, LINE and WeChat show their QR code instead.
  var touch = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  var qrBox = null;
  function closeQr() { if (qrBox) { qrBox.remove(); qrBox = null; } }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-app], a[data-qr]");
    if (!a) { if (qrBox && !qrBox.contains(e.target)) closeQr(); return; }
    var phoneQr = touch && a.getAttribute("data-qr-phone");
    if ((!touch && a.getAttribute("data-qr")) || phoneQr) {
      e.preventDefault();
      closeQr();
      var r = a.getBoundingClientRect();
      qrBox = document.createElement("div");
      qrBox.style.cssText = "position:fixed;z-index:60;width:14rem;padding:1rem;text-align:center;background:#fcfbf8;color:#1e3a5c;border:1px solid rgba(30,58,92,.15);box-shadow:0 20px 25px -5px rgba(0,0,0,.15)";
      qrBox.style.top = Math.max(12, Math.min(window.innerHeight - 300, r.top - 110)) + "px";
      qrBox.style.right = (window.innerWidth - r.left + 12) + "px";
      qrBox.innerHTML = '<p style="margin:0;font-size:.8rem;letter-spacing:.12em"></p><img alt="" width="176" height="176" style="display:block;margin:.5rem auto 0;width:11rem;height:auto"><p style="margin:.5rem 0 0;font-size:.8125rem;line-height:1.4;opacity:.75"></p>';
      qrBox.querySelector("p").textContent = a.getAttribute("data-qr-name");
      qrBox.querySelector("img").src = a.getAttribute("data-qr");
      qrBox.querySelector("img").alt = a.getAttribute("data-qr-name") + " QR";
      qrBox.querySelectorAll("p")[1].textContent = phoneQr ? a.getAttribute("data-qr-phone") : a.getAttribute("data-qr-scan");
      if (phoneQr) {
        qrBox.style.right = "4.5rem";
        qrBox.style.top = "auto";
        qrBox.style.bottom = "1rem";
        var open = document.createElement("a");
        open.href = a.getAttribute("data-qr-open");
        open.textContent = a.getAttribute("data-qr-open-label");
        open.style.cssText = "display:block;margin-top:.75rem;padding:.6rem;background:#1e3a5c;color:#fcfbf8;font-size:.875rem;text-decoration:none";
        qrBox.appendChild(open);
      }
      document.body.appendChild(qrBox);
      return;
    }
    var app = a.getAttribute("data-app");
    if (touch && app) {
      e.preventDefault();
      var web = a.href, left = false;
      var onHide = function () { if (document.hidden) left = true; };
      document.addEventListener("visibilitychange", onHide);
      window.location.href = app;
      setTimeout(function () {
        document.removeEventListener("visibilitychange", onHide);
        if (!left && !document.hidden) window.open(web, "_blank", "noopener");
      }, 1500);
    }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeQr(); });

  /* ---------------------------------------------------------------- copy */

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (b) {
      var done = function () {
        b.querySelector("[data-copy-label]").hidden = true;
        b.querySelector("[data-copy-done]").hidden = false;
      };
      if (navigator.clipboard) navigator.clipboard.writeText(b.getAttribute("data-copy")).then(done, function () {});
      return;
    }
    // Close an open email card when tapping elsewhere
    $$("details.mail-pop[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
  });

  /* ------------------------------------------------------------ enquiry */

  // The enquiry form has no server behind it: it opens an email with the details filled in.
  document.addEventListener("submit", function (e) {
    var f = e.target.closest && e.target.closest("form[data-enquiry]");
    if (!f) return;
    e.preventDefault();
    var v = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ""; };
    var ja = !isEn();
    var subject = (ja ? "【NAMI】ご相談: " : "NAMI enquiry: ") + v("type") + " / " + v("name");
    var lines = [];
    Array.prototype.forEach.call(f.elements, function (el) {
      if (!el.name || el.name === "message" || !el.value) return;
      var label = el.closest("label");
      var text = label ? label.childNodes[0].textContent.replace("*", "").trim() : el.name;
      lines.push(text + ": " + el.value.trim());
    });
    var body = lines.concat(["", v("message")]).join("\n");
    window.location.href = "mailto:" + f.getAttribute("data-enquiry") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });

  /* --------------------------------------------------------------- init */

  function init() {
    initLightboxes();
  }
  init();
  // The site swaps pages without a full reload: pick up new content as it arrives
  var pending = 0;
  new MutationObserver(function () {
    if (!pending) pending = window.requestAnimationFrame(function () { pending = 0; init(); });
  }).observe(document.body, { childList: true, subtree: true });
})();
