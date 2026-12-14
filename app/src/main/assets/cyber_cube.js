// Nawa AI • Jutsu-32 Clean Gemini-Style Editorial UI + Compact Header 3D Cube
(function() {
  document.querySelectorAll(".j32-cube-wrap, .j32-crescent-box, .j32-next-prompts").forEach(e => e.remove());

  const st = document.createElement("style");
  st.textContent = `
    /* 1. تفريغ مساحة الدردشة بالكامل وإزالة التداخل */
    canvas, #coreCanvas, .core-wrap, .orb-wrap, [id*="core"], [class*="core"] {
      display: none !important;
    }
    main, #chat, .chat, .messages {
      padding-top: 56px !important;
      padding-bottom: 125px !important;
      background: #ffffff !important;
    }

    /* 2. المكعب المقصوص بحلقة الدوران مدمج بأناقة في الزاوية العلوية دون تغطية النص */
    .j32-cube-wrap {
      position: fixed; top: 52px; left: 14px; width: 46px; height: 46px; z-index: 9990;
      display: flex; align-items: center; justify-content: center;
    }
    .j32-semi-ring {
      position: absolute; inset: -3px; border-radius: 50%;
      border: 2px solid transparent; border-top-color: #1d4ed8; border-right-color: #10b981;
      transition: transform 0.6s cubic-bezier(.2,.8,.2,1); pointer-events: none;
    }
    .j32-scene { width: 34px; height: 34px; perspective: 200px; cursor: pointer; }
    .j32-cube { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; transition: transform 0.6s cubic-bezier(.2,.8,.2,1); }
    .j32-face {
      position: absolute; width: 34px; height: 34px;
      clip-path: polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px);
      display: flex; align-items: center; justify-content: center;
      color: #ffffff; backface-visibility: hidden; user-select: none;
    }
    .j32-spin-btn {
      position: absolute; right: -8px; bottom: -4px; width: 17px; height: 17px; border-radius: 50%;
      background: #0f172a; color: #fff; border: 1.5px solid #fff; font-size: 9px;
      display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 9992;
    }

    /* 3. كبسولة السائل (نهايتها دائرية ناعمة وظل خفيف غير حاد) */
    .j32-user-pill {
      background: #f1f5f9 !important;
      border: none !important;
      border-radius: 22px !important;
      box-shadow: 0 2px 8px rgba(15,23,42,0.04) !important;
      padding: 10px 16px !important;
      color: #0f172a !important;
      font-weight: 700 !important;
      font-size: 15px !important;
      display: inline-block !important;
      max-width: 82% !important;
      margin: 8px 0 !important;
    }

    /* 4. جواب الذكاء الاصطناعي: سطور مفتوحة على اليمين بدون مربعات وبخط أسود عميق */
    .j32-ai-open {
      background: transparent !important;
      border: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      padding: 8px 4px !important;
      width: 100% !important;
      max-width: 100% !important;
      text-align: right !important;
      direction: rtl !important;
      color: #000000 !important;
      font-weight: 700 !important;
      font-size: 16px !important;
      line-height: 1.75 !important;
    }
    .j32-ai-open * { color: #000000 !important; font-weight: 700 !important; }

    /* 5. نقطتا المتابعة أسفل اليسار */
    .j32-follow-box {
      display: flex; flex-direction: column; align-items: flex-end; gap: 4px;
      margin-top: 6px; padding-left: 6px; direction: ltr;
    }
    .j32-follow-item {
      font-size: 12.5px; font-weight: 700; color: #1d4ed8; cursor: pointer;
      background: #eff6ff; padding: 4px 12px; border-radius: 99px; direction: rtl;
    }
  `;
  document.head.appendChild(st);

  // بناء المكعب المدمج في الأعلى
  const faces = [
    { mode: "TRANSLATE", bg: "#1d4ed8", rot: "rotateY(0deg) translateZ(17px)", view: "rotateX(0deg) rotateY(0deg)", svg: "🌐" },
    { mode: "DECISION_SIM", bg: "#059669", rot: "rotateY(90deg) translateZ(17px)", view: "rotateX(0deg) rotateY(-90deg)", svg: "🎯" },
    { mode: "RESEARCH", bg: "#6d28d9", rot: "rotateY(180deg) translateZ(17px)", view: "rotateX(0deg) rotateY(-180deg)", svg: "🔍" },
    { mode: "AD_STUDIO", bg: "#d97706", rot: "rotateY(-90deg) translateZ(17px)", view: "rotateX(0deg) rotateY(90deg)", svg: "📢" },
    { mode: "JOB_MATCH", bg: "#0284c7", rot: "rotateX(90deg) translateZ(17px)", view: "rotateX(-90deg) rotateY(0deg)", svg: "💼" },
    { mode: "CYBER_SEAL", bg: "#be123c", rot: "rotateX(-90deg) translateZ(17px)", view: "rotateX(90deg) rotateY(0deg)", svg: "🛡️" }
  ];

  let idx = 0, ringDeg = 0;
  const wrap = document.createElement("div");
  wrap.className = "j32-cube-wrap";
  wrap.innerHTML = `
    <div class="j32-semi-ring" id="j32SemiRing"></div>
    <div class="j32-scene" id="j32Scene"><div class="j32-cube" id="j32Cube">
      ${faces.map(f => `<div class="j32-face" style="background:${f.bg};transform:${f.rot}">${f.svg}</div>`).join("")}
    </div></div>
    <button class="j32-spin-btn" id="j32Spin">↻</button>
  `;
  // cube removed for pure clean screen

  const rotateNext = (e) => {
    if (e) e.stopPropagation();
    idx = (idx + 1) % faces.length; ringDeg += 90;
    document.getElementById("j32Cube").style.transform = faces[idx].view;
    document.getElementById("j32SemiRing").style.transform = `rotate(${ringDeg}deg)`;
  };
  document.getElementById("j32Spin").onclick = rotateNext;
  document.getElementById("j32Scene").onclick = () => {
    document.getElementById("dockToolsBtn")?.click();
    const sel = document.getElementById("nawaToolMode");
    if (sel) sel.value = faces[idx].mode;
  };

  // تنسيق الرسائل: كبسولة ناعمة للسائل، وسطور مفتوحة بدون مربعات للجواب + نقطتين أسفل اليسار
  const styleMessages = () => {
    document.querySelectorAll("div").forEach(el => {
      if (el.closest(".j32-cube-wrap, .j32-quick-bar, .dock, .curtain") || el.style.position === "fixed") return;
      const cls = (el.className || "").toString();
      if (cls.includes("user") || cls.includes("me") || cls.includes("sent")) {
        el.classList.add("j32-user-pill");
      } else if ((cls.includes("bot") || cls.includes("ai") || cls.includes("reply") || cls.includes("bubble")) && el.innerText.trim().length > 2) {
        el.classList.add("j32-ai-open");
        if (!el.dataset.hasFollow && el.innerText.trim().length > 15) {
          el.dataset.hasFollow = "1";
          const fb = document.createElement("div");
          fb.className = "j32-follow-box";
          fb.innerHTML = `
            <span class="j32-follow-item" onclick="document.querySelector('input,textarea').value='بشنو نكمل حوارنا؟';document.querySelector('input,textarea').focus();">• بشنو نكمل حوارنا؟</span>
            <span class="j32-follow-item" onclick="document.querySelector('input,textarea').value='بشنو نخدمك اليوم؟';document.querySelector('input,textarea').focus();">• بشنو نخدمك اليوم؟</span>
          `;
          el.appendChild(fb);
        }
      }
    });
  };
  new MutationObserver(styleMessages).observe(document.body, { childList: true, subtree: true });
  setInterval(styleMessages, 600);
})();
