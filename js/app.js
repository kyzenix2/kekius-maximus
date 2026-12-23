/* Kekius Maximus ($KM) - Ethereum site logic */
(function () {
  "use strict";
  var C = window.KM_CONFIG || {};
  var CA = String(C.CA || "TBA").trim();
  var hasCA = /^0x[a-fA-F0-9]{40}$/.test(CA);

  document.querySelectorAll("[data-ca]").forEach(function (el) {
    el.textContent = hasCA ? CA : "TBA";
  });

  var uni = C.UNISWAP_BASE || "https://app.uniswap.org/swap?chain=mainnet";
  document.querySelectorAll("[data-trade]").forEach(function (a) {
    a.href = hasCA ? uni + "&outputCurrency=" + CA : uni;
  });
  document.querySelectorAll("[data-explorer]").forEach(function (a) {
    a.href = hasCA ? (C.ETHERSCAN_BASE || "https://etherscan.io/token/") + CA : "https://etherscan.io/";
  });
  document.querySelectorAll("[data-dex]").forEach(function (a) {
    a.href = hasCA ? (C.DEXSCREENER_BASE || "https://dexscreener.com/ethereum/") + CA : "https://dexscreener.com/ethereum";
  });

  function wireSocial(kind, url) {
    var ok = typeof url === "string" && /^https:\/\//.test(url.trim());
    document.querySelectorAll('[data-social="' + kind + '"]').forEach(function (a) {
      if (ok) { a.href = url.trim(); a.hidden = false; } else { a.hidden = true; }
    });
  }
  wireSocial("x", C.X_URL);
  wireSocial("tg", C.TG_URL);

  // Ribbons
  function fillRibbon(id, words) {
    var el = document.getElementById(id);
    if (!el) return;
    var html = "";
    for (var r = 0; r < 2; r++) {
      for (var i = 0; i < 8; i++) html += "<span>" + words[i % words.length] + "</span>";
    }
    el.innerHTML = html;
  }
  fillRibbon("ribA", ["KEKIUS MAXIMUS", "$KM", "THE GREATEST KEK", "ON ETHEREUM"]);
  fillRibbon("ribB", ["$KM", "ARMOR ON", "CONTROLLER UP", "KEK!"]);

  // Toast
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 1800);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var lbl = btn.querySelector("[data-copy-label]");
    var orig = lbl ? lbl.textContent : "";
    btn.addEventListener("click", function () {
      if (!hasCA) { showToast("Contract address: TBA"); return; }
      var done = function () {
        btn.classList.add("copied");
        if (lbl) lbl.textContent = "Copied";
        showToast("Contract address copied");
        setTimeout(function () { btn.classList.remove("copied"); if (lbl) lbl.textContent = orig; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CA).then(done, function () { fallbackCopy(CA); done(); });
      } else { fallbackCopy(CA); done(); }
    });
  });

  // Mobile menu
  var menuBtn = document.getElementById("menuBtn");
  var menu = document.getElementById("menu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll reveal
  var targets = document.querySelectorAll(".panel, .step, .banner-frame, .contract-card, .sec-head, .rank-card");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    targets.forEach(function (t, i) {
      t.classList.add("reveal");
      t.style.transitionDelay = ((i % 4) * 60) + "ms";
      io.observe(t);
    });
  }

  // Kek Arena
  var kekBtn = document.getElementById("kekBtn");
  var countEl = document.getElementById("kekCount");
  var rankEl = document.getElementById("rankName");
  var barEl = document.getElementById("rankBar");
  var pepe = document.getElementById("arenaPepe");
  var floaters = document.getElementById("floaters");
  var RANKS = ["Recruit", "Legionary", "Gladiator", "Centurion", "Champion", "Kekius Maximus"];
  var count = 0;
  function render() {
    var level = Math.min(Math.floor(count / 25), RANKS.length - 1);
    if (countEl) countEl.textContent = String(count);
    if (rankEl) rankEl.textContent = RANKS[level];
    if (barEl) barEl.style.width = (level === RANKS.length - 1 ? 100 : ((count % 25) / 25) * 100) + "%";
  }
  function kek(evt) {
    count++;
    render();
    if (pepe) { pepe.classList.add("hit"); setTimeout(function () { pepe.classList.remove("hit"); }, 110); }
    if (kekBtn) { kekBtn.classList.add("down"); setTimeout(function () { kekBtn.classList.remove("down"); }, 90); }
    if (floaters && !reduce) {
      var f = document.createElement("span");
      f.className = "floater";
      f.textContent = count % 10 === 0 ? "MAX KEK!" : "KEK!";
      var rect = floaters.getBoundingClientRect();
      var x = evt && evt.clientX ? evt.clientX - rect.left : rect.width / 2;
      var y = evt && evt.clientY ? evt.clientY - rect.top : rect.height * 0.7;
      f.style.left = Math.max(10, Math.min(rect.width - 90, x + (Math.random() * 40 - 20))) + "px";
      f.style.top = y + "px";
      floaters.appendChild(f);
      setTimeout(function () { f.remove(); }, 900);
    }
  }
  if (kekBtn) kekBtn.addEventListener("click", kek);
  document.addEventListener("keydown", function (e) {
    if ((e.key === "k" || e.key === "K") && !/input|textarea/i.test((e.target && e.target.tagName) || "")) kek();
  });
  render();
})();
