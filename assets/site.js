/* Inner pages: menu strip, videos, picture viewer, shop order, forms, scroll-in. */
(function () {
  "use strict";
  var $ = function (i) { return document.getElementById(i); }, all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* Phone menu strip = the whole menu, current page in view */
  var strip = $("section-nav");
  all(".menu a").forEach(function (a) { strip.appendChild(a.cloneNode(true)); });
  var cur = strip.querySelector(".is-current:not(.cart-link)");
  if (cur) strip.scrollLeft = cur.offsetLeft - strip.clientWidth / 2 + cur.offsetWidth / 2;

  /* YouTube loads on click */
  all(".video[data-video-id]").forEach(function (box) {
    var id = box.dataset.videoId, im = box.querySelector("img");
    function small() { im.removeAttribute("srcset"); im.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"; }
    im.addEventListener("error", small, { once: true });
    if (im.complete && im.src && !im.naturalWidth && im.loading !== "lazy") small();
    box.querySelector(".video__play").addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      f.title = box.querySelector(".video__title").textContent.trim();
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true; box.replaceChildren(f); f.focus();
    });
  });

  /* Picture viewer */
  var view;
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-zoom]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !window.HTMLDialogElement) return;
    e.preventDefault();
    if (!view) {
      view = document.createElement("dialog"); view.className = "viewer"; view.setAttribute("aria-label", "Picture");
      view.innerHTML = '<img alt=""><button type="button" aria-label="Close">&times;</button>';
      view.addEventListener("click", function (ev) { if (ev.target.tagName !== "IMG") view.close(); });
      document.body.appendChild(view);
    }
    var im = view.querySelector("img"); im.src = a.href; im.alt = a.querySelector("img").alt; view.showModal();
  });

  /* Shop order */
  var sort = $("sort"), list = $("product-list");
  if (sort) {
    var first = Array.prototype.slice.call(list.children);
    sort.value = "name";
    sort.addEventListener("change", function () {
      var v = sort.value, items = first.slice(), n = function (el, k) { return Number(el.dataset[k]); };
      if (v === "date") items.sort(function (a, b) { return n(b, "id") - n(a, "id"); });
      if (v === "price") items.sort(function (a, b) { return n(a, "price") - n(b, "price"); });
      if (v === "price-desc") items.sort(function (a, b) { return n(b, "price") - n(a, "price"); });
      items.forEach(function (el) { list.appendChild(el); });
    });
  }

  /* Forms */
  function check(form) {
    var bad = null;
    all("#" + (form.id || (form.id = "f1")) + " [required]").forEach(function (el) {
      var v = el.value.trim(), err = $(el.id + "-err");
      var msg = !v ? "This field is required." : el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Please enter a valid email address." : "";
      if (err) { err.textContent = msg; err.hidden = !msg; }
      if (msg) { el.setAttribute("aria-invalid", "true"); if (err) el.setAttribute("aria-describedby", err.id); bad = bad || el; } else { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); }
    });
    if (bad) bad.focus();
    return !bad;
  }
  document.addEventListener("input", function (e) {
    var el = e.target, err = el.id && $(el.id + "-err");
    if (err && !err.hidden && el.value.trim()) { err.hidden = true; el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); }
  });
  var EMAIL = "boom" + "@" + "rajjubaba.com", mail = $("email-link"), form = $("contact-form");
  if (mail) mail.href = "mailto:" + EMAIL;
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = function (k) { return form.elements.namedItem(k).value.trim(); };
    if (f("website") || !check(form)) return;
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Send me a message") + "&body=" + encodeURIComponent(f("message") + "\n\n" + f("name") + " – " + f("email"));
  });
  var pay = $("checkout"), note = $("preview-note");
  if (pay) pay.addEventListener("submit", function (e) {
    e.preventDefault(); note.hidden = true;
    if (check(pay)) { note.textContent = "This is a design preview. No order was placed and no payment was taken."; note.hidden = false; }
  });
  all("form[data-preview]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!check(f)) return;
      var n = f.querySelector(".note"), u = "https://rajjubaba.com/" + f.dataset.preview;
      n.innerHTML = 'This is a design preview, nothing was sent. Use the live page: <a href="' + u + '">rajjubaba.com</a>'; n.hidden = false;
    });
  });

  /* Scroll-in, as on the homepage */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); ro.unobserve(en.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    all(".section-heading, .about__grid > *, .music .video, .duo__text, .strip, .split > *, .gig, .terms li").forEach(function (el) {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("reveal"); ro.observe(el);
    });
  }
  $("year").textContent = new Date().getFullYear();
})();
