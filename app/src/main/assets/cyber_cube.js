// Nawa AI • Ultra-Clean Full-Viewport Chat Flow (Zero Obstructions)
(function() {
  document.querySelectorAll(".j32-center-brand, .j32-cube-wrap, .j32-crescent-box").forEach(e => e.remove());

  const st = document.createElement("style");
  st.textContent = `
    canvas, svg.orb, [class*="orb"], [class*="gem"], [class*="sphere"], [id*="orb"], [id*="canvas"], .j32-center-brand {
      display: none !important;
    }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      height: 100% !important;
      overflow: hidden !important;
      background: #f8fafc !important;
    }
    main, #chat, .chat, .messages, #messages {
      position: fixed !important;
      top: 50px !important;
      bottom: 74px !important;
      left: 0 !important;
      right: 0 !important;
      overflow-y: auto !important;
      padding: 12px 14px !important;
      margin: 0 !important;
      background: #f8fafc !important;
      z-index: 10 !important;
    }
    .j32-user-pill {
      background: #e2e8f0 !important;
      border: none !important;
      border-radius: 22px !important;
      box-shadow: 0 1px 4px rgba(15,23,42,0.05) !important;
      padding: 10px 16px !important;
      color: #0f172a !important;
      font-weight: 700 !important;
      font-size: 15px !important;
      display: inline-block !important;
      max-width: 82% !important;
      margin: 8px 0 !important;
    }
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

  const cleanViewport = () => {
    document.querySelectorAll("canvas").forEach(c => c.style.display = "none");
    document.querySelectorAll("div, h1, h2, span, p").forEach(el => {
      if (el.closest(".dock, .curtain, .j32-follow-box") || el.style.position === "fixed") return;
      const txt = el.innerText ? el.innerText.trim() : "";
      if (el.children.length === 0 && (txt === "Nawa AI" || txt === "JUTSU-32")) el.style.display = "none";
      const rect = el.getBoundingClientRect();
      const bg = getComputedStyle(el).backgroundColor;
      if (el.children.length === 0 && txt === "" && rect.height > 40 && rect.width > 160 && (bg === "rgb(255, 255, 255)" || bg === "rgba(255, 255, 255, 1)")) {
        el.style.display = "none";
      }
      const cls = (el.className || "").toString();
      if (cls.includes("user") || cls.includes("me") || cls.includes("sent")) {
        el.classList.add("j32-user-pill");
      } else if ((cls.includes("bot") || cls.includes("ai") || cls.includes("reply") || cls.includes("bubble")) && txt.length > 2) {
        el.classList.add("j32-ai-open");
        if (!el.dataset.hasFollow && txt.length > 15) {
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

  new MutationObserver(cleanViewport).observe(document.body, { childList: true, subtree: true });
  setInterval(cleanViewport, 400);
  cleanViewport();
})();
