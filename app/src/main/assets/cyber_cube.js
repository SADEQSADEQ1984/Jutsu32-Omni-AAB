// Nawa AI • Jutsu-32 Elevated Core + 3D Cube + Inverted Crescent + Editorial Chat
(function() {
  document.querySelectorAll(".j32-cube-wrap, .j32-crescent-box").forEach(e => e.remove());

  const st = document.createElement("style");
  st.textContent = `
    /* 1. رفع النواة الهندسية لتستقر أسفل الدردشة مباشرة */
    canvas, #coreCanvas, .core-wrap, .orb-wrap, [id*="core"], [class*="core"] {
      position: fixed !important;
      bottom: 245px !important;
      left: 50% !important;
      transform: translateX(-50%) scale(0.82) !important;
      z-index: 20 !important;
      pointer-events: none;
    }

    /* 2. النرد / المكعب المقصوص أسفل النواة */
    .j32-cube-wrap {
      position: fixed; bottom: 162px; left: 50%; transform: translateX(-50%);
      width: 64px; height: 64px; z-index: 9990;
      display: flex; align-items: center; justify-content: center;
    }
    .j32-semi-ring {
      position: absolute; inset: -4px; border-radius: 50%;
      border: 2.5px solid transparent; border-top-color: #1d4ed8; border-right-color: #10b981;
      transition: transform 0.6s cubic-bezier(.2,.8,.2,1); pointer-events: none;
    }
    .j32-scene { width: 46px; height: 46px; perspective: 260px; cursor: pointer; }
    .j32-cube { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; transition: transform 0.6s cubic-bezier(.2,.8,.2,1); }
    .j32-face {
      position: absolute; width: 46px; height: 46px;
      clip-path: polygon(10px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px), 0% 10px);
      display: flex; align-items: center; justify-content: center;
      color: #ffffff; backface-visibility: hidden; user-select: none;
      box-shadow: inset 0 0 10px rgba(255,255,255,0.35);
    }
    .j32-spin-btn {
      position: absolute; right: -10px; bottom: -2px; width: 20px; height: 20px; border-radius: 50%;
      background: #0f172a; color: #fff; border: 1.5px solid #fff; font-size: 11px;
      display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 9992;
    }

    /* 3. الهلال المقلوب للأسفل وتحته JUTSU-32 */
    .j32-crescent-box {
      position: fixed; bottom: 108px; left: 50%; transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; z-index: 9989; pointer-events: none;
    }
    .j32-title-clean {
      font-family: sans-serif; font-weight: 900; font-size: 13px; letter-spacing: 1.5px;
      color: #020617; margin-top: -4px; white-space: nowrap;
    }

    /* 4. إلغاء إطارات الواتساب وتحويل الدردشة لسطور مفتوحة بخط أسود عميق */
    main div, #chat div, .chat div, [class*="row"] > div, [class*="card"] {
      background: transparent !important;
      border-radius: 0 !important;
      box-shadow: none !important;
    }
    main p, main span, main div, #chat p, #chat div, .chat p, .chat div {
      color: #000000 !important;
      font-weight: 700 !important;
    }
  `;
  document.head.appendChild(st);

  // إخفاء نص "نواة AI" المكرر أسفل النواة
  document.querySelectorAll("div, h1, h2, span, p").forEach(el => {
    if (el.children.length === 0 && el.textContent.trim() === "Nawa AI") el.style.display = "none";
  });

  const faces = [
    { mode: "TRANSLATE", bg: "linear-gradient(135deg,#1d4ed8,#3b82f6)", rot: "rotateY(0deg) translateZ(23px)", view: "rotateX(0deg) rotateY(0deg)",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>` },
    { mode: "DECISION_SIM", bg: "linear-gradient(135deg,#059669,#10b981)", rot: "rotateY(90deg) translateZ(23px)", view: "rotateX(0deg) rotateY(-90deg)",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="12 2 19 21 12 17 5 21 12 2"/></svg>` },
    { mode: "RESEARCH", bg: "linear-gradient(135deg,#6d28d9,#8b5cf6)", rot: "rotateY(180deg) translateZ(23px)", view: "rotateX(0deg) rotateY(-180deg)",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>` },
    { mode: "AD_STUDIO", bg: "linear-gradient(135deg,#d97706,#f59e0b)", rot: "rotateY(-90deg) translateZ(23px)", view: "rotateX(0deg) rotateY(90deg)",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>` },
    { mode: "JOB_MATCH", bg: "linear-gradient(135deg,#0284c7,#06b6d4)", rot: "rotateX(90deg) translateZ(23px)", view: "rotateX(-90deg) rotateY(0deg)",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>` },
    { mode: "CYBER_SEAL", bg: "linear-gradient(135deg,#be123c,#f43f5e)", rot: "rotateX(-90deg) translateZ(23px)", view: "rotateX(90deg) rotateY(0deg)",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>` }
  ];

  let idx = 0, ringDeg = 0;
  const wrap = document.createElement("div");
  wrap.className = "j32-cube-wrap";
  wrap.innerHTML = `
    <div class="j32-semi-ring" id="j32SemiRing"></div>
    <div class="j32-scene" id="j32Scene">
      <div class="j32-cube" id="j32Cube">
        ${faces.map(f => `<div class="j32-face" style="background:${f.bg};transform:${f.rot}">${f.svg}</div>`).join("")}
      </div>
    </div>
    <button class="j32-spin-btn" id="j32Spin">↻</button>
  `;
  document.body.appendChild(wrap);

  // إضافة الهلال المقلوب للأسفل وتحته JUTSU-32
  const crescent = document.createElement("div");
  crescent.className = "j32-crescent-box";
  crescent.innerHTML = `
    <svg width="110" height="24" viewBox="0 0 110 24">
      <path d="M 8 4 Q 55 26 102 4 Q 55 18 8 4 Z" fill="#1d4ed8"/>
    </svg>
    <div class="j32-title-clean">JUTSU-32</div>
  `;
  document.body.appendChild(crescent);

  const cube = document.getElementById("j32Cube");
  const ring = document.getElementById("j32SemiRing");

  const rotateNext = (e) => {
    if (e) e.stopPropagation();
    idx = (idx + 1) % faces.length;
    ringDeg += 90;
    cube.style.transform = faces[idx].view;
    ring.style.transform = `rotate(${ringDeg}deg)`;
  };

  document.getElementById("j32Spin").onclick = rotateNext;

  let sx = 0, sy = 0;
  wrap.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  wrap.addEventListener("touchend", e => {
    if (Math.abs(e.changedTouches[0].clientX - sx) > 18 || Math.abs(e.changedTouches[0].clientY - sy) > 18) rotateNext();
  });

  document.getElementById("j32Scene").onclick = () => {
    document.getElementById("dockToolsBtn")?.click();
    const sel = document.getElementById("nawaToolMode");
    if (sel) sel.value = faces[idx].mode;
  };
})();

// Gemini-Style Open Editorial Flow (Zero Boxes, Full-Width Deep Black Text)
(function() {
  const cleanChat = () => {
    document.querySelectorAll("div, section, article").forEach(el => {
      if (el.closest(".j32-cube-wrap, .j32-crescent-box, .j32-quick-bar, .dock, .curtain") || el.style.position === "fixed") return;
      const cs = getComputedStyle(el);
      if (cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent" && el.innerText.trim().length > 0) {
        el.style.cssText += "background:transparent!important;border:none!important;border-radius:0!important;box-shadow:none!important;max-width:100%!important;width:100%!important;padding:6px 2px!important;color:#000000!important;font-weight:700!important;font-size:16px!important;line-height:1.7!important;";
      }
    });
  };
  new MutationObserver(cleanChat).observe(document.body, { childList: true, subtree: true });
  setInterval(cleanChat, 600);
})();
