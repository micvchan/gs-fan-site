/* GS FAN ATLAS — 交互事件（原生 JS，无依赖） */
(function () {
  "use strict";

  var html = document.documentElement;
  html.classList.add("js");

  /* ---------- 明暗 ---------- */
  var KEY = "gs-atlas-mode";
  function paintIcon(on) {
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.innerHTML = on
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8Z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6"/></svg>';
      b.setAttribute("aria-label", on ? "切到浅色" : "切到暗色");
    });
  }
  function applyMode(on) {
    html.setAttribute("data-mode", on ? "dark" : "light");
    try { localStorage.setItem(KEY, on ? "dark" : "light"); } catch (e) {}
    paintIcon(on);
  }
  paintIcon(html.getAttribute("data-mode") === "dark");
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-theme-toggle]");
    if (!t) return;
    applyMode(html.getAttribute("data-mode") !== "dark");
  });

  /* ---------- 阅读进度 ---------- */
  var bar = document.querySelector(".progress");
  if (bar) {
    var tick = false;
    var onScroll = function () {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
        tick = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 入场 ---------- */
  var fades = document.querySelectorAll(".fade");
  if ("IntersectionObserver" in window && fades.length) {
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (it) {
        if (it.isIntersecting) {
          it.target.classList.add("in");
          io.unobserve(it.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    fades.forEach(function (el) { io.observe(el); });
  } else {
    fades.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- 子导航高亮 ---------- */
  var subnav = document.querySelector(".subnav");
  if (subnav) {
    var links = [].slice.call(subnav.querySelectorAll("a"));
    var targets = links.map(function (a) {
      var id = a.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    });
    var setActive = function (idx) {
      links.forEach(function (a, i) { a.classList.toggle("active", i === idx); });
    };
    var spy = function () {
      var y = window.scrollY + window.innerHeight * 0.34;
      var idx = 0;
      targets.forEach(function (el, i) { if (el && el.offsetTop <= y) idx = i; });
      setActive(idx);
    };
    window.addEventListener("scroll", spy, { passive: true });
    spy();
  }

  /* ---------- 本篇段落导航（侧栏刻度 + 窄屏抽屉 + 回顶部环） ---------- */
  (function () {
    var rail = document.getElementById("navrail");
    var card = document.getElementById("navcard");
    var sheet = document.getElementById("navsheet");
    var topBar = document.getElementById("navtop");
    var navBtn = document.getElementById("navbtn");
    var navNow = document.getElementById("navnow");
    var navPg = document.getElementById("navpg");
    var tops = document.getElementById("tops");
    if (!rail || !card || !sheet || !tops) return;
    var fg = tops.querySelector(".tk-fg");

    var items = [];
    var ticks = [];
    var LEN = 119.4;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function text(el) { return (el.textContent || "").trim(); }
    function sectionTitle(el) {
      var h = el.querySelector(".section-head h2, h2");
      return h ? text(h) : text(el);
    }
    function cardName(el) {
      var n = el.querySelector(".char-name");
      if (!n) return text(el);
      var first = n.childNodes[0];
      return first && first.nodeType === 3 ? first.textContent.trim() : text(n);
    }
    function spoilTitle(el) {
      var s = el.querySelector("summary");
      return s ? text(s).replace(/（点开展开）/, "").trim() : text(el);
    }
    function typeLabel(t) {
      return t === "section" ? "章节" : t === "card" ? "人物" : t === "ward" ? "服装" : "折叠";
    }

    function collect() {
      items = [];
      [].slice.call(document.querySelectorAll("main section[id], .char-card, .char-page")).forEach(function (el) {
        var isCard = el.classList.contains("char-card") || el.classList.contains("char-page");
        if (isCard) {
          items.push({ el: el, title: cardName(el), type: "card" });
          el.querySelectorAll(".char-spoiler, .char-ward").forEach(function (node, i) {
            if (node.classList.contains("char-ward")) {
              if (!node.id) node.id = "ward-" + el.id;
              items.push({ el: node, title: "服装偏好", type: "ward" });
            } else {
              if (!node.id) node.id = "spoiler-" + el.id + "-" + i;
              items.push({ el: node, title: spoilTitle(node), type: "spoiler" });
            }
          });
        } else {
          var title = el.id === "overview" ? "概览" : sectionTitle(el);
          items.push({ el: el, title: title, type: "section" });
        }
      });
    }

    function render() {
      rail.innerHTML = "";
      sheet.innerHTML = "";
      ticks = [];
      items.forEach(function (it, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tick t-" + it.type;
        b.addEventListener("click", function () { jump(i); });
        b.addEventListener("mouseenter", function () { showCard(it, i); });
        b.addEventListener("mouseleave", hideCard);
        rail.appendChild(b);
        ticks.push(b);

        var row = document.createElement("button");
        row.type = "button";
        row.className = "nsitem";
        var k = document.createElement("span");
        k.className = "k";
        k.textContent = typeLabel(it.type);
        var x = document.createElement("span");
        x.className = "x";
        x.textContent = it.title;
        row.appendChild(k);
        row.appendChild(x);
        row.addEventListener("click", function () { jump(i); });
        sheet.appendChild(row);
      });
      var many = items.length >= 3;
      rail.classList.toggle("on", many);
      if (topBar) topBar.hidden = !many;
    }

    function jump(i) {
      var it = items[i];
      if (!it) return;
      it.el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      closeSheet();
      hideCard();
    }

    function showCard(it, i) {
      if (window.innerWidth < 900) return;
      card.innerHTML = "";
      var k = document.createElement("div");
      k.className = "k";
      k.innerHTML = '<i class="d-' + it.type + '"></i>';
      k.appendChild(document.createTextNode(typeLabel(it.type) + " · " + (i + 1) + "/" + items.length));
      var x = document.createElement("div");
      x.className = "x";
      x.textContent = it.title;
      card.appendChild(k);
      card.appendChild(x);
      card.classList.add("on");
      var r = ticks[i].getBoundingClientRect();
      var h = card.offsetHeight, w = card.offsetWidth;
      var left = r.right + 14;
      if (left + w > window.innerWidth - 12) left = r.left - w - 14;
      var top = r.top + r.height / 2 - h / 2;
      top = Math.max(12, Math.min(window.innerHeight - h - 12, top));
      card.style.left = Math.max(8, left) + "px";
      card.style.top = top + "px";
    }
    function hideCard() { card.classList.remove("on"); }

    function closeSheet() { document.body.classList.remove("sheet"); }

    function update() {
      if (!items.length) return;
      var idx = 0;
      for (var i = 0; i < items.length; i++) {
        if (items[i].el.getBoundingClientRect().top <= 130) idx = i;
      }
      ticks.forEach(function (t, i) { t.classList.toggle("act", i === idx); });
      if (navNow) navNow.textContent = items[idx].title;
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, h.scrollY / max)) : 0;
      if (navPg) navPg.style.width = (p * 100).toFixed(1) + "%";
      if (fg) fg.style.strokeDashoffset = (LEN * (1 - p)).toFixed(1);
      tops.classList.toggle("on", h.scrollY > 240);
    }

    var tick = false;
    function onScroll() {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () { tick = false; update(); });
    }

    if (navBtn) navBtn.addEventListener("click", function () { document.body.classList.toggle("sheet"); });
    document.addEventListener("click", function (e) {
      if (document.body.classList.contains("sheet") &&
        !e.target.closest("#navsheet") && !e.target.closest("#navbtn")) closeSheet();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeSheet(); hideCard(); }
    });
    tops.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { hideCard(); });

    collect();
    render();
    update();
  })();

  /* ---------- 首页 hero 视差 ---------- */
  var decos = document.querySelectorAll(".hero-deco");
  if (decos.length && window.matchMedia("(pointer:fine)").matches) {
    var raf = 0, mx = 0, my = 0;
    window.addEventListener("mousemove", function (e) {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        decos.forEach(function (d, i) {
          var k = (i + 1) * 7;
          d.style.translate = (mx * k) + "px " + (my * k) + "px";
        });
        raf = 0;
      });
    }, { passive: true });
  }

  /* ---------- 筛选（资料馆 / 创作归档通用） ---------- */
  var chips = document.querySelectorAll(".chip[data-filter]");
  if (chips.length) {
    var items = document.querySelectorAll("[data-series-tag]");
    var search = document.querySelector("[data-search]");
    var empty = document.querySelector("[data-empty]");
    var state = "all";

    var apply = function () {
      var q = (search && search.value || "").trim().toLowerCase();
      var shown = 0;
      items.forEach(function (el) {
        var okSeries = state === "all" || el.getAttribute("data-series-tag") === state;
        var hay = (el.getAttribute("data-keywords") || el.textContent || "").toLowerCase();
        var okText = !q || hay.indexOf(q) > -1;
        var show = okSeries && okText;
        el.style.display = show ? "" : "none";
        if (show) shown++;
      });
      if (empty) empty.style.display = shown ? "none" : "";
    };

    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        state = c.getAttribute("data-filter") || "all";
        chips.forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
        apply();
      });
    });

    if (search) {
      search.addEventListener("input", apply);
      document.addEventListener("keydown", function (e) {
        if (e.target === search && e.key === "Escape") { search.value = ""; apply(); }
      });
    }

    // 键盘 ↑↓ 切换筛选
    document.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      if (/input|textarea/i.test(document.activeElement.tagName)) return;
      var list = [].slice.call(chips);
      var cur = list.findIndex(function (c) { return c.getAttribute("aria-pressed") === "true"; });
      if (cur < 0) cur = 0;
      var next = e.key === "ArrowDown" ? Math.min(cur + 1, list.length - 1) : Math.max(cur - 1, 0);
      list[next].click();
      e.preventDefault();
    });

    // 支持 ?series=gs1 直达
    var p = new URLSearchParams(location.search).get("series");
    if (p) {
      var hit = [].slice.call(chips).find(function (c) { return c.getAttribute("data-filter") === p; });
      if (hit) hit.click(); else apply();
    } else {
      apply();
    }
  }
})();
