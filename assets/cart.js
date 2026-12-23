/* Preview cart, kept in this browser only. On rajjubaba.com WooCommerce does this, so the file does nothing there. */
(function () {
  "use strict";
  if (/(^|\.)rajjubaba\.com$/.test(location.hostname) || !window.RB) return;
  var ROOT = document.documentElement.dataset.root || "./", KEY = "rb-preview-cart", $ = function (i) { return document.getElementById(i); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function read() { try { return (JSON.parse(localStorage.getItem(KEY)) || []).filter(function (l) { return RB.products[l.id] && l.q > 0; }); } catch (e) { return []; } }
  function save(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} draw(); }
  function euro(c) { return "€ " + (c / 100).toFixed(2).replace(".", ","); }
  function add(id, q, price) {
    var c = read(), p = price || RB.products[id][1], l = c.filter(function (x) { return x.id === id && x.p === p; })[0];
    if (l) l.q += q; else c.push({ id: id, q: q, p: p });
    save(c);
  }
  function viewCart(btn) {
    var box = btn.parentElement;
    if (!box.querySelector(".added_to_cart")) btn.insertAdjacentHTML("afterend", '<a href="' + ROOT + 'cart/" class="added_to_cart">View cart</a>');
  }
  function draw() {
    var c = read(), n = 0, sub = 0;
    c.forEach(function (l) { n += l.q; sub += l.q * l.p; });
    document.querySelectorAll(".cart-count").forEach(function (el) {
      el.textContent = n; el.hidden = !n;
      el.parentElement.setAttribute("aria-label", n ? "Cart, " + n + " item" + (n > 1 ? "s" : "") : "Cart");
    });
    var empty = $("cart-empty"), full = $("cart-full") || $("checkout"), tot = $("cart-totals");
    if (!empty) return;
    empty.hidden = !!n; full.hidden = !n;
    if ($("cart-lines")) $("cart-lines").innerHTML = c.map(function (l, i) {
      var p = RB.products[l.id], name = esc(p[0]);
      return '<li class="line" data-i="' + i + '"><img src="' + esc(p[3]) + '" width="84" height="84" alt=""><a class="line__name" href="' + ROOT + p[2] + '">' + name + '</a><span class="line__sum">' + euro(l.q * l.p) +
        '</span><label class="line__qty"><span>' + euro(l.p) + '</span><input type="number" min="1" step="1" value="' + l.q + '" aria-label="' + name + ' quantity"></label><button class="line__del" type="button" aria-label="Remove item: ' + name + '">&times;</button></li>';
    }).join("");
    /* Same fees as the live cart: € 0,30 processing + 2.9% transaction */
    var fee = Math.round(sub * 0.029), rows = "";
    if (tot.hasAttribute("data-lines")) c.forEach(function (l) { rows += "<dt>" + esc(RB.products[l.id][0]) + " × " + l.q + "</dt><dd>" + euro(l.q * l.p) + "</dd>"; });
    tot.innerHTML = rows + "<dt>Subtotal</dt><dd>" + euro(sub) + "</dd><dt>Processing fee</dt><dd>" + euro(30) + "</dd><dt>Transaction fee</dt><dd>" + euro(fee) + '</dd><dt class="sum">Total</dt><dd class="sum">' + euro(sub + 30 + fee) + "</dd>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("a.button[data-product-id]"), d = e.target.closest(".line__del");
    if (b && RB.products[b.dataset.productId]) { e.preventDefault(); add(b.dataset.productId, 1); viewCart(b); }
    if (d) { var c = read(); c.splice(+d.parentElement.dataset.i, 1); save(c); }
  });
  document.addEventListener("change", function (e) {
    var l = e.target.closest(".line"); if (!l) return;
    var c = read(); c[+l.dataset.i].q = Math.max(1, Math.floor(+e.target.value) || 1); save(c);
  });
  document.addEventListener("submit", function (e) {
    var f = e.target.closest(".buy"); if (!f) return;
    e.preventDefault();
    var q = Math.max(1, Math.floor(+f.elements.quantity.value) || 1), own = f.elements.price;
    add(f.dataset.productId, q, own ? Math.round(Math.max(5, +own.value || 5) * 100) : 0);
    viewCart(f.querySelector(".button"));
  });
  window.addEventListener("pageshow", draw);
  draw();
})();
