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
      overflow: hidden; border-radius: 50%;
    }
    .precious-gem {
      width: 175px; height: 175px;
      filter: drop-shadow(0 0 26px rgba(16,185,129,0.5)) drop-shadow(0 0 14px rgba(245,158,11,0.4));
      animation: gemRollIn 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .sword-slash {
      position: absolute; top: -40%; left: -130%; width: 280%; height: 12px;
      background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 30%, #ffffff 50%, #fde047 56%, transparent 100%);
      box-shadow: 0 0 24px #ffffff, 0 0 42px #fbbf24;
      transform: rotate(-38deg);
      animation: swordCut 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.9s forwards;
      pointer-events: none; z-index: 10;
    }
    @keyframes gemRollIn {
      0% { transform: translateX(180px) rotate(360deg) scale(0.4); opacity: 0; }
      75% { transform: translateX(-8px) rotate(-12deg) scale(1.04); opacity: 1; }
      100% { transform: translateX(0px) rotate(0deg) scale(1); opacity: 1; }
    }
    @keyframes swordCut {
      0% { left: -140%; top: -35%; opacity: 1; }
      65% { left: 45%; top: 115%; opacity: 1; }
      100% { left: 150%; top: 165%; opacity: 0; }
    }
    .splash-title {
      margin-top: 14px; color: #f8fafc; font-family: sans-serif;
      font-size: 16px; font-weight: 900; letter-spacing: 3.5px;
      text-shadow: 0 2px 14px rgba(16,185,129,0.5);
    }
  `;
  document.head.appendChild(st);

  const splash = document.createElement("div");
  splash.id = "nawa_gem_splash";
  splash.innerHTML = `
    <div class="gem-stage">
      <!-- جوهرة ثمانية مرصعة بالزمرد والياقوت والتوباز -->
      <svg class="precious-gem" viewBox="0 0 200 200">
        <!-- أوجه خارجية ملونة بالأحجار الكريمة -->
        <polygon points="100,12 162,38 138,68 100,56" fill="#10b981"/> <!-- زمرد -->
        <polygon points="162,38 188,100 144,100 138,68" fill="#059669"/> <!-- زمرد داكن -->
        <polygon points="188,100 162,162 138,132 144,100" fill="#e11d48"/> <!-- ياقوت أحمر -->
        <polygon points="162,162 100,188 100,144 138,132" fill="#be123c"/> <!-- ياقوت داكن -->
        <polygon points="100,188 38,162 62,132 100,144" fill="#2563eb"/> <!-- ياقوت أزرق -->
        <polygon points="38,162 12,100 56,100 62,132" fill="#1d4ed8"/> <!-- ياقوت أزرق داكن -->
        <polygon points="12,100 38,38 62,68 56,100" fill="#f59e0b"/> <!-- توباز ذهبي -->
        <polygon points="38,38 100,12 100,56 62,68" fill="#d97706"/> <!-- كهرمان -->

        <!-- قلب الجوهرة الثماني المتألق -->
        <polygon points="100,56 138,68 144,100 138,132 100,144 62,132 56,100 62,68" fill="#0f172a" stroke="#ffffff" stroke-width="2.5"/>
        <polygon points="100,66 130,76 134,100 130,124 100,134 70,124 66,100 70,76" fill="#34d399" opacity="0.85"/>
        <!-- بريق الألماس في المركز -->
        <polygon points="100,76 118,100 100,124 82,100" fill="#ffffff" opacity="0.92"/>
        <!-- خطوط القطع الهندسي اللامعة -->
        <polygon points="100,12 162,38 188,100 162,162 100,188 38,162 12,100 38,38" fill="none" stroke="#ffffff" stroke-width="2.5"/>
      </svg>
      <div class="sword-slash"></div>
    </div>
    <div class="splash-title">NAWA AI • JUTSU-32</div>
  `;
  document.body.appendChild(splash);

  setTimeout(() => {
    splash.style.opacity = "0";
    splash.style.visibility = "hidden";
    setTimeout(() => splash.remove(), 650);
  }, 2200);
})();
