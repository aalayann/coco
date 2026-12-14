/* Coco Sweets — site behaviour. No dependencies. */
(function () {
  "use strict";
  var D = window.COCO_DATA || {};
  var doc = document.documentElement;
  doc.classList.add("js");
  var fmt = function (n) { return Number(n).toLocaleString("en-US"); };
  var wa = function (msg) { return "https://wa.me/" + (D.whatsapp || "923705824945") + "?text=" + encodeURIComponent(msg); };
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, D); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* 1. Swappable data -> page */
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (v != null) el.textContent = typeof v === "number" ? fmt(v) : v;
  });
  var revHTML = function (r) {
    return '<figure class="rev"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“' + esc(r.text) + '”</blockquote><figcaption class="who">' + (r.sample ? '<span class="sample">Sample review</span>' : "") + esc(r.name) + "</figcaption></figure>";
  };
  document.querySelectorAll("[data-reviews]").forEach(function (el) { if (D.reviews) el.innerHTML = D.reviews.map(revHTML).join(""); });
  document.querySelectorAll("[data-happy-review]").forEach(function (el) { if (D.happyReview) el.innerHTML = revHTML(D.happyReview); });
  if (D.rating && D.rating.show === false) document.querySelectorAll("[data-rating]").forEach(function (el) { el.hidden = true; });

  /* 2. Mobile menu */
  var burger = document.querySelector(".burger"), mnav = document.getElementById("mnav");
  if (burger && mnav) {
    var setOpen = function (open) { burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); mnav.hidden = !open; };
    burger.addEventListener("click", function () { setOpen(burger.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !mnav.hidden) { setOpen(false); burger.focus(); } });
    mnav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  }

  /* 3. Menu tabs (WAI-ARIA tabs, manual hash support) */
  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus, push) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: "nearest", inline: "center" });
      if (push && history.replaceState) history.replaceState(null, "", "#" + tab.getAttribute("aria-controls").replace("panel-", ""));
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        select(t, false, true);
        var top = tablist.closest(".tabs-wrap").getBoundingClientRect().top;
        if (top > 120 || top < 0) window.scrollTo({ top: window.scrollY + document.querySelector(".tabs-wrap").getBoundingClientRect().top - (parseInt(getComputedStyle(doc).getPropertyValue("--hd")) || 66), behavior: "smooth" });
      });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        else if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (k === "Home") n = tabs[0];
        else if (k === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true, true); }
      });
    });
    var fromHash = function () {
      var h = location.hash.slice(1), t = h && tabs.filter(function (x) { return x.getAttribute("aria-controls") === "panel-" + h; })[0];
      select(t || tabs[0], false, false);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
  }

  /* 4. Delivery checker(s) */
  var MIN = D.deliveryMin || 1500;
  var AREAS = {
    mehria: { icon: "ok", title: "Free delivery, any order", text: "Mehria Town, all phases. We deliver every order here." },
    attock: { icon: "warn", title: "Delivered on orders PKR " + fmt(MIN) + "+", text: "Anywhere in Attock on orders of PKR " + fmt(MIN) + " or more. Every family bundle qualifies." },
    kamra: { icon: "warn", title: "Delivered on orders PKR " + fmt(MIN) + "+", text: "Kamra Road is covered on orders of PKR " + fmt(MIN) + "+. Our Kamra Road branch is right there too, so pickup is easy." },
    other: { icon: "ask", title: "Let's confirm on WhatsApp", text: "We're not sure we reach that area yet. Send us your location on WhatsApp and we'll tell you straight away." }
  };
  var classify = function (s) {
    s = (s || "").toLowerCase();
    if (!s.trim()) return null;
    if (/meh?ri?y?a|mehria|mahria/.test(s)) return "mehria";
    if (/kamra\s*road/.test(s)) return "kamra";
    if (/outside|hazro|wah|taxila|islamabad|rawalpindi|pindi|fateh\s*jang|pindigheb|kamra\s*(cantt|town|city)?$/.test(s)) return "other";
    if (/attock|cantt|city|saddar|shinbagh|bazaar|other area in attock/.test(s)) return "attock";
    return "other";
  };
  var ICONS = {
    ok: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>',
    warn: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#5A3828" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M8 3.5v5.5M8 12v.2"/></svg>',
    ask: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#5A3828" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6.9V9.5M8 12v.2"/></svg>'
  };
  document.querySelectorAll("[data-checker]").forEach(function (box) {
    var res = box.querySelector("[data-result]"), range = box.querySelector("[data-cart]"), cartOut = box.querySelector("[data-cart-out]"), bar = box.querySelector(".bar i"), areaIn = box.querySelector("[data-area]"), waBtn = box.querySelector("[data-check-wa]");
    var area = function () {
      var r = box.querySelector('input[type=radio]:checked');
      if (areaIn) return classify(areaIn.value);
      return r ? r.value : "mehria";
    };
    var update = function () {
      var a = area(), cart = range ? +range.value : 0, info = a ? AREAS[a] : null;
      if (!info) { res.innerHTML = '<div class="tick ask">' + ICONS.ask + '</div><div><b>Pick or type your area</b><div class="muted">Mehria Town gets free delivery on any order.</div></div>'; }
      else {
        var extra = "";
        if ((a === "attock" || a === "kamra") && range) extra = cart >= MIN ? " <strong>Your order qualifies.</strong>" : " Add PKR " + fmt(MIN - cart) + " more to qualify.";
        res.innerHTML = '<div class="tick ' + (info.icon === "ok" ? "" : info.icon) + '">' + ICONS[info.icon] + "</div><div><b>" + info.title + '</b><div class="muted">' + info.text + extra + "</div></div>";
      }
      if (range) {
        var pct = Math.min(100, cart / MIN * 100);
        if (bar) bar.style.width = (a === "mehria" ? 100 : pct) + "%";
        if (cartOut) cartOut.textContent = "PKR " + fmt(cart) + (a === "mehria" ? " · free delivery in Mehria Town" : cart >= MIN ? " · Attock-wide delivery unlocked" : " · add PKR " + fmt(MIN - cart) + " for Attock-wide delivery");
      }
      if (waBtn) {
        var place = areaIn ? areaIn.value.trim() : "";
        waBtn.href = wa("Hi Coco! Do you deliver to " + (place || "my area") + "? My order is around PKR " + fmt(cart) + ".");
      }
    };
    box.addEventListener("input", update);
    box.addEventListener("change", update);
    update();
  });

  /* 5. Happy Coco custom order form -> WhatsApp */
  var form = document.getElementById("hc-form");
  if (form) {
    var dateIn = form.querySelector("#f-date");
    if (dateIn) { var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); dateIn.min = t.toISOString().slice(0, 10); }
    var setErr = function (el, msg) { var e = document.getElementById(el.id + "-err"); el.setAttribute("aria-invalid", msg ? "true" : "false"); if (e) e.textContent = msg || ""; };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { var el = form.querySelector("#" + id); return el ? el.value.trim() : ""; };
      var bad = null;
      [["f-name", "Please add your name."], ["f-occasion", "Please choose the occasion."], ["f-date", "Please pick a date."]].forEach(function (p) {
        var el = form.querySelector("#" + p[0]), ok = !!el.value.trim();
        if (ok && p[0] === "f-date" && el.min && el.value < el.min) { setErr(el, "Please pick a date from today onwards."); bad = bad || el; return; }
        setErr(el, ok ? "" : p[1]); if (!ok) bad = bad || el;
      });
      if (bad) { bad.focus(); return; }
      var needs = Array.prototype.map.call(form.querySelectorAll('input[name=need]:checked'), function (x) { return x.value; });
      var budget = form.querySelector('input[name=budget]:checked');
      var d = v("f-date"), dd = d ? d.split("-").reverse().join("/") : "";
      var lines = [
        "Hi Happy Coco! I'd like to plan a celebration.",
        "",
        "Name: " + v("f-name"),
        "Occasion: " + v("f-occasion"),
        "Date: " + dd,
        v("f-size") && "Size / servings: " + v("f-size"),
        v("f-flavour") && "Flavour: " + v("f-flavour"),
        needs.length && "I need: " + needs.join(", "),
        budget && "Budget: PKR " + budget.value,
        v("f-area") && "Delivery: " + v("f-area"),
        v("f-msg") && "Message / notes: " + v("f-msg")
      ].filter(function (x) { return typeof x === "string"; });
      var url = wa(lines.join("\n"));
      var status = form.querySelector("[data-form-status]");
      if (status) status.textContent = "Opening WhatsApp with your details…";
      window.open(url, "_blank", "noopener");
    });
    form.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid") === "true" && e.target.value.trim()) setErr(e.target, ""); });
  }

  /* Quick-pick area chips fill the checker input */
  document.querySelectorAll("[data-fill]").forEach(function (b) {
    b.addEventListener("click", function () {
      var box = b.closest("[data-checker]"), inp = box && box.querySelector("[data-area]");
      if (!inp) return;
      inp.value = b.getAttribute("data-fill");
      inp.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });

  /* 6. Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
