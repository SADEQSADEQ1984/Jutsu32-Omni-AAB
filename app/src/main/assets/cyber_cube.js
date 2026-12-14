// Nawa AI • Jutsu-32 Pure Clean Canvas & Centered Title
(function() {
  const st = document.createElement("style");
  st.textContent = `
    canvas, svg.orb, [class*="orb"], [class*="gem"], [class*="sphere"], [id*="orb"], [id*="canvas"] {
      display: none !important;
    }
    main, #chat, .chat, .messages {
      padding-top: 56px !important;
      padding-bottom: 80px !important;
      background: #f8fafc !important;
    }
    .j32-center-brand {
      text-align: center;
      font-family: sans-serif;
      font-weight: 900;
      font-size: 24px;
      color: #0f172a;
      margin: 14px auto 6px auto;
      letter-spacing: 0.5px;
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

  const purifyScreen = () => {
    // 1. إخفاء الجوهرة والاسم السفلي المكرر والمستطيل الأبيض الفارغ
    document.querySelectorAll("canvas").forEach(c => c.style.display = "none");
    document.querySelectorAll("div, h1, h2, span, p").forEach(el => {
      if (el.closest(".j32-center-brand, .j32-follow-box, .dock, .curtain") || el.style.position === "fixed") return;
      const txt = el.innerText ? el.innerText.trim() : "";
      if (el.children.length === 0 && txt === "Nawa AI") el.style.display = "none";
      // إخفاء المستطيل الأبيض الفارغ في المنتصف
      const rect = el.getBoundingClientRect();
      const bg = getComputedStyle(el).backgroundColor;
      if (el.children.length === 0 && txt === "" && rect.height > 45 && rect.width > 180 && (bg === "rgb(255, 255, 255)" || bg === "rgba(255, 255, 255, 1)")) {
        el.style.display = "none";
      }
    });

    // 2. وضع اسم Nawa AI في أعلى المنتصف فوق عبارة الترحيب
    if (!document.querySelector(".j32-center-brand")) {
      const target = Array.from(document.querySelectorAll("div, p, span")).find(e => e.innerText && e.innerText.includes("اسحب الستارة"));
      if (target && target.parentElement) {
        const brand = document.createElement("div");
        brand.className = "j32-center-brand";
        brand.innerText = "Nawa AI";
        target.parentElement.insertBefore(brand, target);
      }
    }

    // 3. تنسيق الدردشة: كبسولة ناعمة للسائل وسطور مفتوحة بخط أسود عميق للجواب
    document.querySelectorAll("div").forEach(el => {
      if (el.closest(".j32-center-brand, .dock, .curtain") || el.style.position === "fixed") return;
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

  new MutationObserver(purifyScreen).observe(document.body, { childList: true, subtree: true });
  setInterval(purifyScreen, 400);
  purifyScreen();
})();
