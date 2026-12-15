(function() {
  const st = document.createElement("style");
  st.textContent = `
    #nawa_gem_splash {
      position: fixed; inset: 0;
      background: radial-gradient(circle at center, #0f172a 0%, #020617 100%);
      z-index: 999999; display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      transition: opacity 0.6s ease, visibility 0.6s ease;
    }
    .gem-stage {
      position: relative; width: 220px; height: 220px;
      display: flex; align-items: center; justify-content: center;
      overflow: hidden; border-radius: 36px;
    }
    .wire-gem {
      width: 190px; height: 190px;
      filter: drop-shadow(0 0 28px rgba(56,189,248,0.45));
      animation: gemSpinIn 1.3s cubic-bezier(0.16,1,0.3,1) forwards;
    }
    .sword-slash {
      position: absolute; top: -40%; left: -130%; width: 280%; height: 12px;
      background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 30%, #ffffff 50%, #38bdf8 56%, transparent 100%);
      box-shadow: 0 0 24px #ffffff, 0 0 42px #38bdf8;
      transform: rotate(-38deg);
      animation: swordCut 0.95s cubic-bezier(0.16,1,0.3,1) 0.35s forwards;
      pointer-events: none; z-index: 10;
    }
    @keyframes gemSpinIn {
      0% { transform: scale(0.65) rotate(-18deg); opacity: 0; }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    @keyframes swordCut {
      0% { left: -140%; top: -35%; opacity: 1; }
      65% { left: 45%; top: 115%; opacity: 1; }
      100% { left: 150%; top: 165%; opacity: 0; }
    }
    .splash-title {
      margin-top: 14px; color: #f8fafc; font-family: sans-serif;
      font-size: 16px; font-weight: 900; letter-spacing: 3.5px;
      text-shadow: 0 2px 14px rgba(56,189,248,0.5);
    }
  `;
  document.head.appendChild(st);

  const cleanTimer = setInterval(() => {
    document.querySelectorAll("div, canvas, svg").forEach(el => {
      if (!el.closest("#nawa_gem_splash") && !el.closest("#tri_wheel_modal") && !el.closest("#tri_icons_grid")) {
        if (el.textContent && el.textContent.trim() === "JUTSU-32" && el.parentElement) {
          el.parentElement.style.display = "none";
        }
      }
    });
  }, 40);

  const splash = document.createElement("div");
  splash.id = "nawa_gem_splash";
  splash.innerHTML = `
    <div class="gem-stage">
      <svg class="wire-gem" viewBox="0 0 200 200" fill="none">
        <g stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
          <polygon points="100,16 168,54 182,126 134,180 66,180 18,126 32,54" stroke="#38bdf8"/>
          <polyline points="100,16 100,72 168,54" stroke="#10b981"/>
          <polyline points="100,16 48,78 32,54" stroke="#f59e0b"/>
          <polyline points="48,78 100,72 152,82 168,54" stroke="#a855f7"/>
          <polyline points="18,126 48,78 66,180" stroke="#ec4899"/>
          <polyline points="182,126 152,82 134,180" stroke="#22c55e"/>
          <polygon points="100,72 152,82 134,180 66,180 48,78" stroke="#fbbf24" stroke-width="2.2"/>
          <line x1="100" y1="72" x2="100" y2="142" stroke="#38bdf8"/>
          <polyline points="48,78 100,142 152,82" stroke="#f43f5e"/>
          <polyline points="66,180 100,142 134,180" stroke="#10b981"/>
        </g>
        <circle cx="100" cy="16" r="4" fill="#38bdf8"/>
        <circle cx="168" cy="54" r="4" fill="#10b981"/>
        <circle cx="32" cy="54" r="4" fill="#f59e0b"/>
        <circle cx="100" cy="72" r="4.5" fill="#ffffff"/>
        <circle cx="100" cy="142" r="4" fill="#fbbf24"/>
      </svg>
      <div class="sword-slash"></div>
    </div>
    <div class="splash-title">NAWA AI • JUTSU-32</div>
  `;
  document.body.appendChild(splash);

  setTimeout(() => {
    clearInterval(cleanTimer);
    splash.style.opacity = "0";
    splash.style.visibility = "hidden";
    setTimeout(() => splash.remove(), 650);
  }, 2100);
})();
