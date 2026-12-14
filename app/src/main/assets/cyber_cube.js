// Nawa AI - Jutsu-32 Chamfered 3D Cube & Editorial Typography
(function() {
  const old = document.querySelector(".j32-cube-wrap");
  if (old) old.remove();

  const st = document.createElement("style");
  st.textContent = `
    /* Elevate core canvas and anchor 3D cube centered right below it */
    canvas, #coreCanvas, .core-wrap, .orb-wrap {
      transform: translateY(-58px) !important;
      transition: transform 0.4s ease;
    }
    .j32-cube-wrap {
      position: fixed; bottom: 114px; left: 50%; transform: translateX(-50%);
      width: 68px; height: 68px; z-index: 9990;
      display: flex; align-items: center; justify-content: center;
    }
    .j32-semi-ring {
      position: absolute; inset: -4px; border-radius: 50%;
      border: 2.5px solid transparent; border-top-color: #1d4ed8; border-right-color: #10b981;
      transition: transform 0.6s cubic-bezier(.2,.8,.2,1); pointer-events: none;
    }
    .j32-scene { width: 48px; height: 48px; perspective: 260px; cursor: pointer; }
    .j32-cube { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; transition: transform 0.6s cubic-bezier(.2,.8,.2,1); }
    .j32-face {
      position: absolute; width: 48px; height: 48px;
      clip-path: polygon(11px 0%, calc(100% - 11px) 0%, 100% 11px, 100% calc(100% - 11px), calc(100% - 11px) 100%, 11px 100%, 0% calc(100% - 11px), 0% 11px);
      display: flex; align-items: center; justify-content: center;
      color: #ffffff; backface-visibility: hidden; user-select: none;
      box-shadow: inset 0 0 10px rgba(255,255,255,0.35);
    }
    .j32-spin-btn {
      position: absolute; right: -10px; bottom: -2px; width: 21px; height: 21px; border-radius: 50%;
      background: #0f172a; color: #fff; border: 1.5px solid #fff; font-size: 11px;
      display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 9992;
    }

    /* Frameless Editorial Chat Lines with Deep Black Bold Font */
    .bubble, .msg, .message, .chat-bubble, [class*="bubble"], [class*="msg-"] {
      background: transparent !important;
      border: none !important;
      border-bottom: 1px solid rgba(15, 23, 42, 0.14) !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      padding: 10px 4px !important;
      color: #020617 !important;
      font-weight: 700 !important;
      font-size: 15.5px !important;
      line-height: 1.65 !important;
    }
    .bubble *, .msg *, .message *, [class*="bubble"] * {
      color: #020617 !important;
      font-weight: 700 !important;
    }
  `;
  document.head.appendChild(st);

  const faces = [
    { mode: "TRANSLATE", bg: "linear-gradient(135deg,#1d4ed8,#3b82f6)", rot: "rotateY(0deg) translateZ(24px)", view: "rotateX(0deg) rotateY(0deg)",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>` },
    { mode: "DECISION_SIM", bg: "linear-gradient(135deg,#059669,#10b981)", rot: "rotateY(90deg) translateZ(24px)", view: "rotateX(0deg) rotateY(-90deg)",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="12 2 19 21 12 17 5 21 12 2"/></svg>` },
    { mode: "RESEARCH", bg: "linear-gradient(135deg,#6d28d9,#8b5cf6)", rot: "rotateY(180deg) translateZ(24px)", view: "rotateX(0deg) rotateY(-180deg)",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>` },
    { mode: "AD_STUDIO", bg: "linear-gradient(135deg,#d97706,#f59e0b)", rot: "rotateY(-90deg) translateZ(24px)", view: "rotateX(0deg) rotateY(90deg)",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>` },
    { mode: "JOB_MATCH", bg: "linear-gradient(135deg,#0284c7,#06b6d4)", rot: "rotateX(90deg) translateZ(24px)", view: "rotateX(-90deg) rotateY(0deg)",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>` },
    { mode: "CYBER_SEAL", bg: "linear-gradient(135deg,#be123c,#f43f5e)", rot: "rotateX(-90deg) translateZ(24px)", view: "rotateX(90deg) rotateY(0deg)",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>` }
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
