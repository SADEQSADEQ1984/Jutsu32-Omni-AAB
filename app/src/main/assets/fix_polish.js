(function() {
  // 1. إخفاء أوامر النظام من فقاعات المحادثة وإظهار كلام المستخدم فقط
  const cleanObserver = new MutationObserver(() => {
    document.querySelectorAll("#chatBox div, .msg, .message").forEach(el => {
      if (el.textContent.includes("[أنت الآن في وضع") || el.textContent.includes("[أنت الآن مرشد")) {
        const parts = el.textContent.split("رسالة المستخدم الصوتية:");
        if (parts.length > 1) el.textContent = "🎙️ " + parts[1].trim();
      }
    });
    // إصلاح الصور المكسورة في القائمة الجانبية
    document.querySelectorAll("img").forEach(img => {
      img.onerror = () => { img.style.display = "none"; };
      if (img.complete && img.naturalWidth === 0) img.style.display = "none";
    });
  });
  cleanObserver.observe(document.body, { childList: true, subtree: true });

  // 2. ربط زر "التطبيقات" الأزرق الجانبي ببوابة الـ 24 خانة فوراً
  setInterval(() => {
    document.querySelectorAll("button, div, span, a").forEach(el => {
      const txt = el.textContent.trim();
      if ((txt.includes("التطبيقات") || txt === "تطبيقاتي") && el.children.length <= 1 && !el.dataset.hubLinked) {
        el.dataset.hubLinked = "1";
        el.style.cursor = "pointer";
        el.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.openMyAppsModal) window.openMyAppsModal();
        }, true);
      }
    });
  }, 1000);

  // 3. ضبط المسافة العلوية حتى ما يتداخل زر الاتصال الصوتي ويا الرسائل
  const style = document.createElement("style");
  style.textContent = `
    #chatBox { padding-top: 64px !important; }
    #nawaVoiceCallBar { top: 54px !important; left: 12px !important; z-index: 9990 !important; }
  `;
  document.head.appendChild(style);
})();

// 4. إبعاد شريط الإدخال عن أزرار الهاتف السفلية وضبط الحواف العلوية
const safeStyle = document.createElement("style");
safeStyle.textContent = `
  body { padding-top: 28px !important; padding-bottom: 54px !important; box-sizing: border-box !important; }
  .input-bar, #unifiedDock, footer, form { bottom: 48px !important; z-index: 9995 !important; }
  #chatBox { padding-bottom: 130px !important; }
`;
document.head.appendChild(safeStyle);

// 5. إغلاق الستارة الجانبية عند الضغط خارجها
document.addEventListener("click", (e) => {
  document.querySelectorAll("aside, .drawer, [id*='drawer'], [id*='Drawer']").forEach(d => {
    if (d.offsetWidth > 100 && !d.contains(e.target) && !e.target.closest("button")) {
      d.style.transform = "translateX(100%)";
      d.classList.remove("open", "active");
    }
  });
});
