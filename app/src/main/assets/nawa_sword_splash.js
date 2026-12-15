(function() {
  const style = document.createElement("style");
  style.textContent = `
    #nawa_gem_splash {
      position: fixed;
      inset: 0;
      background: radial-gradient(circle at center, #0f172a 0%, #020617 100%);
      z-index: 999999;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transition: opacity 0.65s ease, visibility 0.65s ease;
    }
    .gem-stage {
      position: relative;
      width: 220px;
      height: 220px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: 32px;
    }
    .gem-stage canvas, .gem-stage svg {
      width: 195px !important;
      height: 195px !important;
      filter: drop-shadow(0 0 24px rgba(56, 189, 248, 0.55));
      animation: gemEntrance 1.2s ease-out forwards;
    }
    /* ضربة السيف الوميضية الحادة فوق الجوهرة */
    .sword-slash {
      position: absolute;
      top: -40%;
      left: -130%;
      width: 280%;
      height: 11px;
      background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 30%, #ffffff 50%, #38bdf8 55%, transparent 100%);
      box-shadow: 0 0 20px #ffffff, 0 0 38px #38bdf8;
      transform: rotate(-38deg);
      animation: swordCut 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s forwards;
      pointer-events: none;
      z-index: 10;
    }
    @keyframes gemEntrance {
      0% { transform: scale(0.75); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes swordCut {
      0% { left: -140%; top: -35%; opacity: 1; }
      60% { left: 45%; top: 115%; opacity: 1; }
      100% { left: 150%; top: 165%; opacity: 0; }
    }
    .splash-title {
      margin-top: 16px;
      color: #f8fafc;
      font-family: sans-serif;
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 3.5px;
      text-shadow: 0 2px 12px rgba(56,189,248,0.5);
    }
  `;
  document.head.appendChild(style);

  const splash = document.createElement("div");
  splash.id = "nawa_gem_splash";
  splash.innerHTML = `
    <div class="gem-stage" id="nawa_gem_holder">
      <div class="sword-slash"></div>
    </div>
    <div class="splash-title">NAWA AI • JUTSU-32</div>
  `;
  document.body.appendChild(splash);

  // سحب الجوهرة الشبكية الحقيقية من الدردشة ونقلها إلى شاشة البداية وإلغاء الشكل الأزرق القديم
  let moved = false;
  const transferLoop = setInterval(() => {
    // 1. إخفاء شاشة البداية الزرقاء القديمة إن وجدت
    document.querySelectorAll("div").forEach(d => {
      if (d.id !== "nawa_gem_splash" && d.textContent && d.textContent.trim() === "NAWA AI • JUTSU-32") {
        const box = d.closest("div[style*='fixed'], div[class*='splash']") || d.parentElement;
        if (box && box.id !== "nawa_gem_splash") box.style.display = "none";
      }
    });

    // 2. نقل الجوهرة الشبكية (Canvas/SVG) من الدردشة إلى شاشة البداية
    if (!moved) {
      const holder = document.getElementById("nawa_gem_holder");
      const candidates = Array.from(document.querySelectorAll("canvas, svg")).filter(el =>
        !el.closest("#nawa_gem_splash") && !el.closest("#tri_wheel_modal") && el.getBoundingClientRect().width > 70
      );
      if (candidates.length > 0 && holder) {
        const gemEl = candidates[0];
        const wrapper = gemEl.parentElement;
        holder.insertBefore(gemEl, holder.firstChild);
        // إخفاء الحاوية الفارغة في الدردشة ونص JUTSU-32 السفلي
        if (wrapper && wrapper.id !== "nawa_gem_holder") {
          wrapper.style.display = "none";
        }
        moved = true;
      }
    }
  }, 40);

  // إغلاق شاشة البداية بنعومة بعد انتهاء ضربة السيف (2.1 ثانية) وتنظيف الدردشة
  setTimeout(() => {
    clearInterval(transferLoop);
    splash.style.opacity = "0";
    splash.style.visibility = "hidden";
    setTimeout(() => splash.remove(), 650);
  }, 2100);
})();
