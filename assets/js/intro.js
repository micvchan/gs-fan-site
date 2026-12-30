/* 进站开场：每次进站从四册代表物里随机抽一枚，播完或跳过即摘掉。
   只在根 index.html 挂载，几何路径与 hero-deco / 系列页共用同一份自制 SVG。 */
(function () {
  'use strict';
  var KEY = 'gs-intro-seen';
  var TOTAL = 2800;

  var q = new URLSearchParams(location.search);
  var force = q.get('intro');
  if (force === 'off') return;
  if (!force) {
    try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  }
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!document.body) return;

  var MOTIFS = [
    { id: "gs1", name: "幸运草", color: "#5e9c3f", svg: "<g fill=\"currentColor\">\n<path d=\"M100 100C100 72 86 48 64 43c-15-3-27 8-25 24 3 23 30 36 61 33Z\"/>\n<path d=\"M100 100C100 72 86 48 64 43c-15-3-27 8-25 24 3 23 30 36 61 33Z\" transform=\"rotate(90 100 100)\"/>\n<path d=\"M100 100C100 72 86 48 64 43c-15-3-27 8-25 24 3 23 30 36 61 33Z\" transform=\"rotate(180 100 100)\"/>\n<path d=\"M100 100C100 72 86 48 64 43c-15-3-27 8-25 24 3 23 30 36 61 33Z\" transform=\"rotate(270 100 100)\"/>\n</g><path d=\"M100 104c4 32 12 52 26 70\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\"/>" },
    { id: "gs2", name: "海螺", color: "#1d6f9c", svg: "<path d=\"M 113.73 169.79 C 117.24 183.95 123.04 182.02 128.38 195.57 C 129.78 199.77 137.42 197.23 136.02 193.03 C 129.98 179.71 135.78 177.77 132.27 163.61 C 128.87 153.41 110.33 159.59 113.73 169.79 Z\" fill=\"currentColor\"/><path d=\"M 79.30 8.00 C 75.85 7.62 75.47 16.82 73.55 21.80 C 71.63 26.78 69.53 32.53 67.80 37.90 C 66.08 43.27 64.35 49.02 63.20 54.00 C 62.05 58.98 60.13 62.82 60.90 67.80 C 61.67 72.78 67.42 78.15 67.80 83.90 C 68.18 89.65 63.39 95.40 63.20 102.30 C 63.01 109.20 64.16 117.63 66.65 125.30 C 69.14 132.97 73.55 141.78 78.15 148.30 C 82.75 154.82 88.50 160.57 94.25 164.40 C 100.00 168.23 107.09 170.53 112.65 171.30 C 118.21 172.07 122.81 171.11 127.60 169.00 C 132.39 166.89 136.80 163.25 141.40 158.65 C 146.00 154.05 151.56 147.72 155.20 141.40 C 158.84 135.08 161.72 127.41 163.25 120.70 C 164.78 113.99 166.12 106.90 164.40 101.15 C 162.67 95.40 157.31 90.23 152.90 86.20 C 148.49 82.17 143.12 80.83 137.95 77.00 C 132.77 73.17 127.22 68.57 121.85 63.20 C 116.48 57.83 110.35 51.32 105.75 44.80 C 101.15 38.28 98.66 30.23 94.25 24.10 C 89.84 17.97 82.75 8.38 79.30 8.00 C 75.85 7.62 74.51 19.50 73.55 21.80 Z\" fill=\"currentColor\"/><path d=\"M 63.20 56.30 C 65.12 58.98 69.72 67.80 74.70 72.40 C 79.68 77.00 86.20 81.22 93.10 83.90 C 100.00 86.58 108.62 88.50 116.10 88.50 C 123.57 88.50 134.31 84.67 137.95 83.90 \" fill=\"none\" stroke=\"var(--shell-paper)\" stroke-width=\"2.9899999999999998\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-opacity=\"0.85\"/><path d=\"M 67.80 90.80 C 70.48 93.48 77.77 102.68 83.90 106.90 C 90.03 111.12 97.70 114.57 104.60 116.10 C 111.50 117.63 118.97 117.44 125.30 116.10 C 131.62 114.76 139.68 109.39 142.55 108.05 \" fill=\"none\" stroke=\"var(--shell-paper)\" stroke-width=\"2.9899999999999998\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-opacity=\"0.85\"/><path d=\"M 79.30 132.20 C 82.37 134.12 91.38 141.40 97.70 143.70 C 104.03 146.00 113.99 145.62 117.25 146.00 \" fill=\"none\" stroke=\"var(--shell-paper)\" stroke-width=\"2.9899999999999998\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-opacity=\"0.85\"/><path d=\"M 142.30 97.13 C 145.11 102.59 152.20 113.83 152.08 123.00 C 150.21 131.80 140.53 150.02 131.30 148.87 C 122.40 146.17 120.97 125.58 122.84 116.79 C 126.46 108.36 137.51 100.98 142.30 97.13 Z\" fill=\"var(--shell-paper)\"/><path d=\"M 141.46 101.07 C 143.55 105.63 148.84 115.01 148.61 122.76 C 147.02 130.22 139.25 145.76 132.14 144.93 C 125.30 142.79 124.53 125.43 126.11 117.98 C 129.05 110.81 137.70 104.39 141.46 101.07 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.6799999999999997\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 144.05 94.32 C 147.48 100.44 156.10 113.07 156.12 123.26 C 154.04 133.02 142.85 153.12 131.85 151.68 C 121.23 148.53 119.17 125.60 121.25 115.85 C 125.41 106.54 138.42 98.52 144.05 94.32 Z\" fill=\"none\" stroke=\"var(--shell-paper)\" stroke-width=\"1.8399999999999999\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-opacity=\"0.9\"/>" },
    { id: "gs3", name: "樱草", color: "#cf5a86", svg: "<g fill=\"currentColor\">\n<ellipse cx=\"100\" cy=\"56\" rx=\"26\" ry=\"32\"/>\n<ellipse cx=\"100\" cy=\"56\" rx=\"26\" ry=\"32\" transform=\"rotate(72 100 100)\"/>\n<ellipse cx=\"100\" cy=\"56\" rx=\"26\" ry=\"32\" transform=\"rotate(144 100 100)\"/>\n<ellipse cx=\"100\" cy=\"56\" rx=\"26\" ry=\"32\" transform=\"rotate(216 100 100)\"/>\n<ellipse cx=\"100\" cy=\"56\" rx=\"26\" ry=\"32\" transform=\"rotate(288 100 100)\"/>\n</g><circle cx=\"100\" cy=\"100\" r=\"13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/>" },
    { id: "gs4", name: "风车", color: "#e8830f", svg: "<g fill=\"currentColor\">\n<path d=\"M100 100 94 22 140 40 108 96Z\"/>\n<path d=\"M100 100 94 22 140 40 108 96Z\" transform=\"rotate(90 100 100)\"/>\n<path d=\"M100 100 94 22 140 40 108 96Z\" transform=\"rotate(180 100 100)\"/>\n<path d=\"M100 100 94 22 140 40 108 96Z\" transform=\"rotate(270 100 100)\"/>\n</g><circle cx=\"100\" cy=\"100\" r=\"5\" fill=\"currentColor\"/>" }
  ];

  var pick = null;
  if (force) {
    for (var i = 0; i < MOTIFS.length; i++) if (MOTIFS[i].id === force) pick = MOTIFS[i];
    if (!pick) return;
  } else {
    pick = MOTIFS[Math.floor(Math.random() * MOTIFS.length)];
  }

  var el = document.createElement('div');
  el.className = 'intro';
  el.setAttribute('aria-hidden', 'true');
  el.style.setProperty('--intro-accent', pick.color);
  el.innerHTML =
    '<div class="intro-stage">' +
      '<div class="intro-dot"></div>' +
      '<div class="intro-mark"><svg viewBox="0 0 200 200" role="presentation">' + pick.svg + '</svg></div>' +
    '</div>';

  document.documentElement.classList.add('intro-lock');
  document.body.appendChild(el);
  try { sessionStorage.setItem(KEY, '1'); } catch (e) {}

  /* 截图核对用：?intro=gs1&at=1000 把时间轴冻在 1000ms 那一帧，正常访问不会走到这里 */
  var at = parseInt(q.get('at'), 10);
  if (!isNaN(at)) {
    var off = (-at / 1000) + 's';
    el.style.animationDelay = off;
    el.style.animationPlayState = 'paused';
    var dot = el.querySelector('.intro-dot');
    var mark = el.querySelector('.intro-mark');
    if (dot) { dot.style.animationDelay = off; dot.style.animationPlayState = 'paused'; }
    if (mark) { mark.style.animationDelay = off; mark.style.animationPlayState = 'paused'; }
    document.documentElement.classList.remove('intro-lock');
    return;
  }

  var done = false;
  function finish() {
    if (done) return;
    done = true;
    document.documentElement.classList.remove('intro-lock');
    window.removeEventListener('keydown', onKey);
    document.removeEventListener('pointerdown', onTap, true);
    el.classList.add('intro--out');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
  }
  function onKey(e) { if (e.key === 'Escape') finish(); }
  function onTap() { finish(); }

  window.addEventListener('keydown', onKey);
  document.addEventListener('pointerdown', onTap, true);
  el.addEventListener('animationend', function (e) {
    if (e.animationName === 'intro-veil') finish();
  });
  setTimeout(finish, TOTAL + 200);
})();
