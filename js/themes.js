(function () {
  "use strict";
  /* Đặt SHOW_PICKER = false (hoặc mở link với ?pick=0) để ẩn nút chọn màu khi gửi thiệp cho khách */
  var SHOW_PICKER = true;
  var KEY = "thiep-theme";
  var DEFAULT_ID = "hong-pastel";

  var THEMES = [
    { id: "ruou-vang", n: "Đỏ rượu vang và vàng kim", s: "Truyền thống, ấm cúng",
      w3: "#2e070d", w: "#4a0c16", w2: "#6d1220", deep: "#33080f", lo: "#5a0f1a", mid: "#8d1727", hi: "#a51d2e", red: "#a01c2c",
      iv: "#f8f0e1", pa: "#fffaf1", g: "#c8a055", g2: "#ecd29a", g3: "#9a7430", ink: "#3b2b25", mu: "#6a5248", mu2: "#9a857a",
      b1: "#fbefd2", b2: "#d8b46c", b3: "#f3deaa", f1: "#b0843a", f2: "#f7e6b4" },
    { id: "ngoc-luc-bao", n: "Xanh ngọc lục bảo và vàng", s: "Hợp ảnh áo dài xanh",
      w3: "#0a2a21", w: "#0f3b2e", w2: "#1d5a45", deep: "#0c2d23", lo: "#144533", mid: "#1f6a4e", hi: "#2a8561", red: "#2f7d5b",
      iv: "#f3efe0", pa: "#fbf8ee", g: "#c8a055", g2: "#ecd29a", g3: "#8f6d2b", ink: "#1f2e27", mu: "#4f6157", mu2: "#7e8f84",
      b1: "#fbefd2", b2: "#d8b46c", b3: "#f3deaa", f1: "#b0843a", f2: "#f7e6b4" },
    { id: "hong-phan", n: "Hồng phấn và vàng hồng", s: "Lãng mạn, nhẹ nhàng",
      w3: "#4a1a2a", w: "#6b2c3e", w2: "#8e4659", deep: "#4d1c2c", lo: "#6b2c3e", mid: "#8a3f55", hi: "#a85268", red: "#b76e79",
      iv: "#fbefea", pa: "#fff7f3", g: "#c4857f", g2: "#f4cfc6", g3: "#94505a", ink: "#4a2a30", mu: "#7a5560", mu2: "#a8868e",
      b1: "#fde9e2", b2: "#d9a29b", b3: "#f6cfc6", f1: "#b9756f", f2: "#fbe4dc" },
    { id: "hong-pastel", n: "Hồng pastel và trắng", s: "Ngọt ngào, trong trẻo",
      w3: "#b3496a", w: "#a23d5c", w2: "#a24d68", deep: "#8f3d57", lo: "#bf5a7c", mid: "#c9688a", hi: "#d77a9a", red: "#d4708f",
      iv: "#fff0f4", pa: "#fffdfd", g: "#eeb3c5", g2: "#ffe3ea", g3: "#a85a72", ink: "#5a3340", mu: "#86596a", mu2: "#b08a98",
      b1: "#fff2f5", b2: "#f0b8c6", b3: "#fbd9e2", f1: "#f4c6d3", f2: "#ffffff" },
    { id: "navy-champagne", n: "Xanh navy và champagne", s: "Trang trọng, hiện đại",
      w3: "#0b1830", w: "#12233f", w2: "#233a63", deep: "#0e1d38", lo: "#172d52", mid: "#233f6e", hi: "#2f5189", red: "#2c4a7c",
      iv: "#f4f1ea", pa: "#fbf9f4", g: "#c9a96a", g2: "#ecd9a8", g3: "#8d7340", ink: "#1d2433", mu: "#4f586b", mu2: "#8089a0",
      b1: "#f6ead0", b2: "#d4b57a", b3: "#ecd9a8", f1: "#b3935a", f2: "#f6e8c4" },
    { id: "sage", n: "Xanh sage và kem", s: "Vườn cây, ngoài trời",
      w3: "#2a3a2e", w: "#3f5443", w2: "#4f6a54", deep: "#2d3f32", lo: "#3f5443", mid: "#55705a", hi: "#6b8a70", red: "#a7845a",
      iv: "#f4f1e6", pa: "#fbf9f1", g: "#b59467", g2: "#e6dcc0", g3: "#7d6240", ink: "#2f3a30", mu: "#55655a", mu2: "#8a988d",
      b1: "#f3ecd6", b2: "#c9b08a", b3: "#e6d7b5", f1: "#9c7e55", f2: "#efe3c4" },
    { id: "xanh-bang", n: "Xanh băng và bạc", s: "Mùa đông, ngày 24/12",
      w3: "#1c2f43", w: "#2b4560", w2: "#3b5d7e", deep: "#1f364d", lo: "#2b4560", mid: "#3d6082", hi: "#4f7a9f", red: "#5f86a8",
      iv: "#eef2f5", pa: "#f8fafc", g: "#9fb0c0", g2: "#dce6ef", g3: "#5f7287", ink: "#22313f", mu: "#4d5f70", mu2: "#8496a6",
      b1: "#f1f5f9", b2: "#b6c4d2", b3: "#dde6ee", f1: "#8498ab", f2: "#eef3f8" },
    { id: "oai-huong", n: "Tím oải hương và vàng", s: "Mộng mơ, hoa tím",
      w3: "#30244a", w: "#4b3a6b", w2: "#6a5590", deep: "#35285a", lo: "#4b3a6b", mid: "#655090", hi: "#7d68a8", red: "#7d68a8",
      iv: "#f3eff7", pa: "#fbf9fd", g: "#c8a055", g2: "#f0dfae", g3: "#8a6a2e", ink: "#342a4a", mu: "#62557a", mu2: "#9387a8",
      b1: "#fbefd2", b2: "#d8b46c", b3: "#f3deaa", f1: "#b0843a", f2: "#f7e6b4" },
    { id: "cam-dat", n: "Cam đất và kem", s: "Boho, ấm áp, gần gũi",
      w3: "#4a2214", w: "#7a3a24", w2: "#9b5239", deep: "#4d2315", lo: "#6e331f", mid: "#9b5239", hi: "#b86a4a", red: "#c8704a",
      iv: "#f7ece0", pa: "#fffaf3", g: "#cf9f6a", g2: "#f3d9b8", g3: "#8f5f2f", ink: "#4a2f24", mu: "#755645", mu2: "#a38878",
      b1: "#fbe9d2", b2: "#d9a672", b3: "#f2d3ae", f1: "#b47a43", f2: "#f8e1c0" },
    { id: "den-vang", n: "Đen và vàng champagne", s: "Tối giản, sang trọng",
      w3: "#0d0d0d", w: "#1a1a1a", w2: "#3a3a3a", deep: "#121212", lo: "#1f1f1f", mid: "#2d2d2d", hi: "#404040", red: "#8a7444",
      iv: "#f5f2ec", pa: "#fcfaf6", g: "#c9a96a", g2: "#ecd9a8", g3: "#85703f", ink: "#222222", mu: "#55524c", mu2: "#8d8a82",
      b1: "#f6ead0", b2: "#d4b57a", b3: "#ecd9a8", f1: "#b3935a", f2: "#f6e8c4" }
  ];

  function rgb(h) { h = h.replace("#", ""); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function hex(a) { return "#" + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
  function mix(h, to, k) { var a = rgb(h), b = rgb(to); return hex([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]); }
  function trip(h) { return rgb(h).join(","); }

  var root = document.documentElement, cur = THEMES[0];

  function apply(id, save) {
    var t = THEMES[0];
    THEMES.forEach(function (x) { if (x.id === id) t = x; });
    cur = t;
    var v = {
      "--wine3": t.w3, "--wine": t.w, "--wine2": t.w2, "--deep": t.deep, "--lo": t.lo, "--mid": t.mid, "--hi": t.hi, "--red": t.red,
      "--ivory": t.iv, "--paper": t.pa, "--gold": t.g, "--gold2": t.g2, "--gold3": t.g3, "--ink": t.ink, "--muted": t.mu, "--muted2": t.mu2,
      "--btn1": t.b1, "--btn2": t.b2, "--btn3": t.b3, "--foil1": t.f1, "--foil2": t.f2, "--foil4": mix(t.f2, "#ffffff", .55),
      "--wine-rgb": trip(t.w), "--wine2-rgb": trip(t.w2), "--wine3-rgb": trip(t.w3), "--deep-rgb": trip(mix(t.deep, "#000000", .3)),
      "--gold-rgb": trip(t.g), "--gold2-rgb": trip(t.g2), "--paper-rgb": trip(t.pa)
    };
    for (var k in v) root.style.setProperty(k, v[k]);
    root.setAttribute("data-theme", t.id);
    window.__dust = [trip(mix(t.g2, "#ffffff", .1)), trip(mix(t.g2, "#ffffff", .45))];
    window.__confetti = [t.g2, t.g, t.pa, t.red, t.f2, t.hi];
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t.w);
    if (save) { try { localStorage.setItem(KEY, t.id); } catch (e) {} }
    mark();
  }

  function pick() {
    var q = /[?&]theme=([\w-]+)/.exec(location.search);
    if (q) return q[1];
    try { return localStorage.getItem(KEY) || DEFAULT_ID; } catch (e) { return DEFAULT_ID; }
  }

  var panel, btn;
  function mark() {
    if (!panel) return;
    panel.querySelectorAll(".tp-opt").forEach(function (o) {
      var on = o.getAttribute("data-id") === cur.id;
      o.classList.toggle("on", on);
      o.setAttribute("aria-checked", on ? "true" : "false");
    });
  }
  function build() {
    if (/[?&]pick=0/.test(location.search) || !SHOW_PICKER) return;
    btn = document.createElement("button");
    btn.id = "themeBtn"; btn.className = "themebtn"; btn.type = "button";
    btn.setAttribute("aria-label", "Chọn màu thiệp"); btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.2-4-7-9-7Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.2" r="1"/><circle cx="14.5" cy="7.2" r="1"/></svg>';
    panel = document.createElement("div");
    panel.id = "themePanel"; panel.className = "themepanel"; panel.hidden = true;
    panel.setAttribute("role", "radiogroup"); panel.setAttribute("aria-label", "Chọn màu thiệp");
    var h = '<p class="tp-h">Chọn màu thiệp</p>';
    THEMES.forEach(function (t) {
      h += '<button type="button" class="tp-opt" role="radio" data-id="' + t.id + '">' +
        '<span class="tp-dots"><i style="background:' + t.w + '"></i><i style="background:' + t.mid + '"></i><i style="background:' + t.pa + '"></i><i style="background:' + t.g + '"></i><i style="background:' + t.g2 + '"></i></span>' +
        '<span class="tp-t"><b>' + t.n + '</b><small>' + t.s + '</small></span><em aria-hidden="true">✓</em></button>';
    });
    panel.innerHTML = h;
    document.body.appendChild(panel);
    document.body.appendChild(btn);
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      panel.hidden = !panel.hidden;
      btn.setAttribute("aria-expanded", panel.hidden ? "false" : "true");
    });
    panel.addEventListener("click", function (e) {
      e.stopPropagation();
      var o = e.target.closest(".tp-opt");
      if (o) apply(o.getAttribute("data-id"), true);
    });
    document.addEventListener("click", function () { if (!panel.hidden) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
    window.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
    mark();
  }

  apply(pick(), false);
  window.Theme = { list: THEMES, apply: function (id) { apply(id, true); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
