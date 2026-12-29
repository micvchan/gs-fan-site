/* ==========================================================================
   心跳回忆 Girl's Side · 同人站  |  站点交互事件
   作者：micvchan · 纯原生 JS，依赖 Bootstrap Bundle（仅用其 Modal 组件）
   ========================================================================== */
(function () {
  "use strict";

  var html = document.documentElement;
  html.classList.add("js");

  /* ---------- 1. 明暗模式：跟随上次选择，默认浅色 ---------- */
  var MODE_KEY = "gsfan-mode";
  function applyMode(mode) {
    html.setAttribute("data-mode", mode === "dark" ? "dark" : "light");
    var icon = document.getElementById("modeIcon");
    if (icon) {
      // 月亮 = 切到暗色前；太阳 = 切到亮色前
      icon.innerHTML =
        mode === "dark"
          ? '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.4v2M12 19.6v2M2.4 12h2M19.6 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/>'
          : '<path d="M20.5 14.8A8.6 8.6 0 1 1 9.2 3.5a7 7 0 0 0 11.3 11.3Z"/>';
    }
  }
  var savedMode = null;
  try {
    savedMode = localStorage.getItem(MODE_KEY);
  } catch (e) {}
  applyMode(savedMode || "light");

  var modeBtn = document.getElementById("modeToggle");
  if (modeBtn) {
    modeBtn.addEventListener("click", function () {
      var next = html.getAttribute("data-mode") === "dark" ? "light" : "dark";
      applyMode(next);
      try {
        localStorage.setItem(MODE_KEY, next);
      } catch (e) {}
    });
  }

  /* ---------- 2. 阅读进度条 ---------- */
  var progress = document.getElementById("scrollProgress");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (progress) progress.style.width = p + "%";
    if (toTop) toTop.classList.toggle("show", h.scrollTop > 420);
    updateSubNav();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 3. 滚动入场 ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- 4. 系列页锚点子导航高亮 ---------- */
  var subNav = document.querySelector(".sub-nav");
  function updateSubNav() {
    if (!subNav) return;
    var links = subNav.querySelectorAll("a[href^='#']");
    if (!links.length) return;
    var offset = 140;
    var current = links[0];
    links.forEach(function (l) {
      var target = document.querySelector(l.getAttribute("href"));
      if (!target) return;
      if (target.getBoundingClientRect().top - offset <= 0) current = l;
    });
    links.forEach(function (l) {
      l.classList.toggle("active", l === current);
    });
  }

  /* ---------- 5. 目录卡：点击弹出占位说明 ---------- */
  var modalEl = document.getElementById("tocModal");
  var modalTitle = document.getElementById("tocModalTitle");
  var modalBody = document.getElementById("tocModalBody");
  var tocModal = modalEl && window.bootstrap ? new window.bootstrap.Modal(modalEl) : null;

  document.querySelectorAll("[data-toc]").forEach(function (card) {
    card.addEventListener("click", function () {
      var name = card.getAttribute("data-toc");
      var desc = card.getAttribute("data-toc-desc") || "";
      var plan = card.getAttribute("data-toc-plan") || "";
      if (modalTitle) modalTitle.textContent = name;
      if (modalBody) {
        modalBody.innerHTML =
          '<p class="text-soft mb-3" style="font-size:.92rem;line-height:1.9">' +
          desc +
          "</p>" +
          (plan
            ? '<div class="p-3 rounded-3" style="background:var(--paper-3)">' +
              '<div class="eyebrow mb-1">本模块将收录</div>' +
              '<div style="font-size:.88rem;line-height:1.9">' +
              plan +
              "</div></div>"
            : "") +
          '<p class="text-soft mt-3 mb-0" style="font-size:.8rem">当前为骨架阶段，内容整理中。';
      }
      if (tocModal) tocModal.show();
    });
  });

  /* ---------- 6. 记住上次浏览的系列（首页给出"继续"提示） ---------- */
  var LAST_KEY = "gsfan-last-series";
  var cont = document.getElementById("continueHint");
  if (cont) {
    var last = null;
    try {
      last = localStorage.getItem(LAST_KEY);
    } catch (e) {}
    if (last) {
      var map = { gs1: "GS1 · 幸运草", gs2: "GS2 · 海螺", gs3: "GS3 · 樱草", gs4: "GS4 · 风车" };
      cont.innerHTML =
        '上次你在 <a href="' + last + '/" class="ghost-link">' + (map[last] || last) + "</a>，接着看？";
      cont.hidden = false;
    }
  }
  var seriesBody = document.body.getAttribute("data-series");
  if (seriesBody) {
    try {
      localStorage.setItem(LAST_KEY, seriesBody);
    } catch (e) {}
  }
})();
