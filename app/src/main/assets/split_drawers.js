(function() {
  // 1. إنشاء ستارة التطبيقات المستقلة للدوائر الـ 8 فقط
  if (!document.getElementById("nawa_apps_curtain")) {
    const appsDrawer = document.createElement("div");
    appsDrawer.id = "nawa_apps_curtain";
    appsDrawer.style.cssText = "position:fixed;top:0;right:-320px;width:295px;height:100vh;background:#ffffff;z-index:99998;box-shadow:-8px 0 25px rgba(15,23,42,0.18);transition:right 0.3s ease;overflow-y:auto;padding:16px 12px 30px;box-sizing:border-box;direction:rtl;";
    appsDrawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid #e2e8f0;">
        <span style="font-weight:900;font-size:15px;color:#0f172a;">🌐 بوابة التطبيقات والقطاعات</span>
        <button id="close_apps_curtain" style="border:none;background:#f1f5f9;border-radius:50%;width:30px;height:30px;font-weight:bold;cursor:pointer;">✕</button>
      </div>
      <div id="curtain_grid_holder"></div>
    `;
    document.body.appendChild(appsDrawer);

    const tabHandle = document.createElement("div");
    tabHandle.id = "nawa_curtain_tab";
    tabHandle.style.cssText = "position:fixed;top:42%;right:0;width:28px;height:96px;background:linear-gradient(180deg,#2563eb,#1d4ed8);color:#fff;border-radius:14px 0 0 14px;z-index:99997;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;box-shadow:-3px 4px 12px rgba(37,99,235,0.35);";
    tabHandle.innerHTML = `<span style="font-size:13px;">◀</span><span style="writing-mode:vertical-rl;font-size:10.5px;font-weight:bold;">التطبيقات</span>`;
    document.body.appendChild(tabHandle);

    const backdrop = document.createElement("div");
    backdrop.id = "nawa_curtain_backdrop";
    backdrop.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.4);z-index:99996;display:none;";
    document.body.appendChild(backdrop);

    const openC = () => { appsDrawer.style.right = "0px"; backdrop.style.display = "block"; };
    const closeC = () => { appsDrawer.style.right = "-320px"; backdrop.style.display = "none"; };
    tabHandle.onclick = openC;
    backdrop.onclick = closeC;
    document.getElementById("close_apps_curtain").onclick = closeC;

    let sx = 0;
    document.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, {passive:true});
    document.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - sx;
      if (sx > window.innerWidth - 45 && dx < -45) openC();
      if (appsDrawer.style.right === "0px" && dx > 50) closeC();
    }, {passive:true});
  }

  // 2. تنظيف قائمة الخطوط الثلاث (☰) + تحويل زر "مسح" إلى "🌐 اللغات"
  const DUPLICATES = [
    "الحساب الشخصي والباقة",
    "استوديو الإعلانات الشاملة",
    "البوصلة وتحديد الموقع",
    "محرك الترجمة الاحترافية",
    "الختم السايبراني"
  ];

  setInterval(() => {
    // نقل الدوائر الـ 8 إلى ستارة التطبيقات المستقلة
    const grid = document.getElementById("tri_icons_grid");
    const holder = document.getElementById("curtain_grid_holder");
    if (grid && holder && grid.parentElement !== holder) {
      holder.appendChild(grid);
    }

    // استبدال زر "مسح" في الشريط العلوي بأيقونة الترجمة وتعدد اللغات
    document.querySelectorAll("button").forEach(btn => {
      if (btn.textContent.trim() === "مسح") {
        btn.innerHTML = "🌐 اللغات";
        btn.style.background = "#eff6ff";
        btn.style.color = "#1d4ed8";
        btn.style.border = "1px solid #bfdbfe";
        btn.style.fontWeight = "bold";
        btn.onclick = (e) => {
          e.stopPropagation();
          const trBtn = Array.from(document.querySelectorAll(".drawer-item, button, div"))
            .find(el => el.textContent && el.textContent.includes("محرك الترجمة"));
          if (trBtn) trBtn.click();
          else alert("🌐 محرك الترجمة الفورية وتعدد اللغات نشط (العربية / الإنجليزية / الكردية / الصينية)");
        };
      }
    });

    // إخفاء العناصر المكررة من قائمة الخطوط الثلاث (☰)
    const side = document.getElementById("sideDrawer");
    if (side) {
      side.querySelectorAll(".drawer-item, button, div").forEach(el => {
        if (el.children.length === 0 && DUPLICATES.some(d => el.textContent.includes(d))) {
          const item = el.closest(".drawer-item") || el;
          item.style.display = "none";
        }
        // توضيح قسم التحقق العميق داخل النواة
        if (el.children.length === 0 && el.textContent.includes("البحث والتحليل العميق")) {
          el.textContent = "🧠 عالم التحقق العميق (النواة)";
        }
      });
    }
  }, 300);
})();
