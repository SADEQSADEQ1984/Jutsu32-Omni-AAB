// Nawa AI • Gemini-Style Open Editorial Responses (Zero Boxes, Thick Black Text)
(function() {
  const st = document.createElement("style");
  st.textContent = `
    /* إزالة كل المربعات والإطارات من منطقة المحادثة وتغميق الخط */
    #messages > div, .messages > div, main > div, [class*="row"], [class*="msg"] {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }
    /* كبسولة ناعمة لرسالة المستخدم فقط */
    .j32-user-pill {
      background: #e2e8f0 !important;
      border-radius: 22px !important;
      padding: 10px 16px !important;
      color: #020617 !important;
      font-weight: 800 !important;
      font-size: 16px !important;
      display: inline-block !important;
      max-width: 82% !important;
    }
    /* رد الذكاء الاصطناعي: كتابة مفتوحة بدون مربع وبخط أسود سميك وواضح */
    .j32-ai-plain, .j32-ai-plain * {
      background: transparent !important;
      border: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      color: #000000 !important;
      font-weight: 800 !important;
      font-size: 16.5px !important;
      line-height: 1.8 !important;
      text-align: right !important;
      direction: rtl !important;
      width: 100% !important;
      max-width: 100% !important;
      padding-left: 2px !important;
      padding-right: 2px !important;
    }
  `;
  document.head.appendChild(st);

  const enforceEditorial = () => {
    document.querySelectorAll("div, article, section").forEach(el => {
      if (el.closest(".dock, .curtain, .j32-follow-box") || el.style.position === "fixed") return;
      const txt = (el.innerText || "").trim();
      if (!txt || el.querySelector("input, textarea, button")) return;
      const cls = (el.className || "").toString();
      const isUser = cls.includes("user") || cls.includes("me") || cls.includes("sent") || getComputedStyle(el).alignSelf === "flex-end";
      if (isUser && txt.length < 250) {
        el.classList.add("j32-user-pill");
      } else if (txt.length > 12) {
        el.classList.add("j32-ai-plain");
      }
    });
  };

  new MutationObserver(enforceEditorial).observe(document.body, { childList: true, subtree: true });
  setInterval(enforceEditorial, 400);
  enforceEditorial();
})();

// إزالة الظل والغلاف الضبابي الثابت فوق حقل الكتابة السفلي وجعله مرناً مع النص فقط
(function() {
  const fixDock = document.createElement("style");
  fixDock.textContent = `
    .dock, .dock::before, .dock::after, footer, footer::before, footer::after,
    [class*="dock"], [class*="dock"]::before, [class*="input-bar"]::before {
      background: #ffffff !important;
      background-image: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      box-shadow: 0 -1px 6px rgba(15,23,42,0.06) !important;
      height: auto !important;
      min-height: 58px !important;
    }
    main, #chat, .chat, .messages, #messages {
      bottom: 66px !important;
      padding-bottom: 14px !important;
    }
  `;
  document.head.appendChild(fixDock);
})();
