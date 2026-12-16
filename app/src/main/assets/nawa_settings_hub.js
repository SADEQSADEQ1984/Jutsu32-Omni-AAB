(function() {
  // 1. حقن ستايلات التحكم الشمولي في الخط والاتجاه
  const st = document.createElement("style");
  st.id = "nawa_dynamic_prefs";
  document.head.appendChild(st);

  function applyPrefs() {
    const prefs = JSON.parse(localStorage.getItem("nawa_prefs") || '{"fontSize":"15","fontWeight":"700","fontFamily":"sans-serif","flipLayout":false,"lang":"ar"}');
    let css = `
      body, p, div, span, button, input, textarea {
        font-family: ${prefs.fontFamily} !important;
        font-weight: ${prefs.fontWeight} !important;
      }
      #chatBox, .msg, textarea, input[type="text"] {
        font-size: ${prefs.fontSize}px !important;
      }
    `;
    if (prefs.flipLayout) {
      css += `
        #nawa_apps_curtain { right: auto !important; left: -320px; border-radius: 0 18px 18px 0; }
        #nawa_apps_curtain.open-left { left: 0px !important; }
        #nawa_curtain_tab { right: auto !important; left: 0 !important; border-radius: 0 14px 14px 0 !important; }
        #inputBar, .input-bar, form { flex-direction: row-reverse !important; }
      `;
    }
    st.textContent = css;
  }
  applyPrefs();

  // 2. نافذة الضبط الشمولي
  window.openUniversalSettings = function() {
    const prefs = JSON.parse(localStorage.getItem("nawa_prefs") || '{"fontSize":"15","fontWeight":"700","fontFamily":"sans-serif","flipLayout":false,"lang":"ar"}');
    let modal = document.getElementById("nawa_settings_modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "nawa_settings_modal";
      modal.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;";
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";
    modal.innerHTML = `
      <div style="background:#fff;border-radius:22px;width:100%;max-width:350px;padding:18px;position:relative;box-shadow:0 20px 30px rgba(0,0,0,0.25);font-family:sans-serif;">
        <button onclick="document.getElementById('nawa_settings_modal').style.display='none'" style="position:absolute;top:14px;left:14px;border:none;background:#f1f5f9;border-radius:50%;width:30px;height:30px;font-weight:bold;cursor:pointer;">✕</button>
        <div style="font-size:16px;font-weight:900;color:#0f172a;margin-bottom:14px;">⚙️ الضبط الشمولي للنظام</div>

        <!-- اللغة -->
        <div style="margin-bottom:12px;">
          <label style="display:block;font-size:12px;color:#475569;margin-bottom:4px;">🌐 لغة النظام والنطق:</label>
          <select id="pref_lang" style="width:100%;padding:8px;border-radius:10px;border:1px solid #cbd5e1;">
            <option value="ar" ${prefs.lang==="ar"?"selected":""}>العربية (افتراضي)</option>
            <option value="en" ${prefs.lang==="en"?"selected":""}>English (الإنجليزية)</option>
            <option value="ku" ${prefs.lang==="ku"?"selected":""}>کوردی (الكردية)</option>
            <option value="zh" ${prefs.lang==="zh"?"selected":""}>中文 (الصينية)</option>
          </select>
        </div>

        <!-- اتجاه التبويب والإرسال -->
        <div style="margin-bottom:12px;background:#f8fafc;padding:10px;border-radius:12px;border:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:12.5px;color:#0f172a;">🔄 عكس الاتجاه (الستارة يسار / الإرسال يمين)</span>
          <input type="checkbox" id="pref_flip" ${prefs.flipLayout?"checked":""} style="width:18px;height:18px;cursor:pointer;">
        </div>

        <!-- نوع الخط -->
        <div style="margin-bottom:12px;">
          <label style="display:block;font-size:12px;color:#475569;margin-bottom:4px;">🔤 نوع الخط:</label>
          <select id="pref_family" style="width:100%;padding:8px;border-radius:10px;border:1px solid #cbd5e1;">
            <option value="sans-serif" ${prefs.fontFamily==="sans-serif"?"selected":""}>خط النظام الحديث (Sans)</option>
            <option value="Tahoma, Arial, sans-serif" ${prefs.fontFamily.includes("Tahoma")?"selected":""}>خط واضح وعريض (Tahoma)</option>
            <option value="monospace" ${prefs.fontFamily==="monospace"?"selected":""}>خط تقني هندسي (Monospace)</option>
          </select>
        </div>

        <!-- سماكة وحجم الخط -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
          <div>
            <label style="display:block;font-size:12px;color:#475569;margin-bottom:4px;">🖊️ سماكة الخط:</label>
            <select id="pref_weight" style="width:100%;padding:8px;border-radius:10px;border:1px solid #cbd5e1;">
              <option value="400" ${prefs.fontWeight==="400"?"selected":""}>عادي</option>
              <option value="700" ${prefs.fontWeight==="700"?"selected":""}>عريض (Bold)</option>
              <option value="900" ${prefs.fontWeight==="900"?"selected":""}>فائق السماكة</option>
            </select>
          </div>
          <div>
            <label style="display:block;font-size:12px;color:#475569;margin-bottom:4px;">📏 حجم الخط:</label>
            <select id="pref_size" style="width:100%;padding:8px;border-radius:10px;border:1px solid #cbd5e1;">
              <option value="13" ${prefs.fontSize==="13"?"selected":""}>صغير (13)</option>
              <option value="15" ${prefs.fontSize==="15"?"selected":""}>متوسط (15)</option>
              <option value="18" ${prefs.fontSize==="18"?"selected":""}>كبير (18)</option>
            </select>
          </div>
        </div>

        <button onclick="saveUniversalSettings()" style="width:100%;padding:11px;background:#2563eb;color:#fff;border:none;border-radius:12px;font-size:14px;font-weight:bold;cursor:pointer;">حفظ وتطبيق الإعدادات</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
        <button onclick="openUniversalSettings()" style="padding:11px;background:#0f172a;color:#fff;border:none;border-radius:11px;font-size:13.5px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
          <span>⚙️</span><span>الضبط</span>
        </button>
        <button onclick="openAboutSlide()" style="padding:11px;background:#1e40af;color:#fff;border:none;border-radius:11px;font-size:13.5px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
          <span>ℹ️</span><span>من نحن</span>
        </button>
      </div>
    `;
  };

  window.saveUniversalSettings = function() {
    const newPrefs = {
      lang: document.getElementById("pref_lang").value,
      flipLayout: document.getElementById("pref_flip").checked,
      fontFamily: document.getElementById("pref_family").value,
      fontWeight: document.getElementById("pref_weight").value,
      fontSize: document.getElementById("pref_size").value
    };
    localStorage.setItem("nawa_prefs", JSON.stringify(newPrefs));
    applyPrefs();
    document.getElementById("nawa_settings_modal").style.display = "none";
  };

  // 3. حقن زر الضبط الشمولي + أزرار الطوارئ الأوفلاين داخل قائمة الخطوط الثلاث (☰)
  setInterval(() => {
    const side = document.getElementById("sideDrawer");
    if (!side || document.getElementById("nawa_three_lines_extras")) return;

    const box = document.createElement("div");
    box.id = "nawa_three_lines_extras";
    box.style.cssText = "margin-top:10px;padding:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:14px;direction:rtl;";
    box.innerHTML = `
      <div style="font-size:12px;font-weight:bold;color:#dc2626;margin-bottom:6px;text-align:center;">🚨 أرقام الطوارئ (تعمل أوفلاين):</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
        <a href="tel:emergency_services" style="background:#dc2626;color:#fff;text-decoration:none;padding:7px 4px;border-radius:8px;font-size:11px;font-weight:bold;text-align:center;">الموحد emergency_services</a>
        <a href="tel:122" style="background:#0284c7;color:#fff;text-decoration:none;padding:7px 4px;border-radius:8px;font-size:11px;font-weight:bold;text-align:center;">إسعاف 122</a>
        <a href="tel:115" style="background:#ea580c;color:#fff;text-decoration:none;padding:7px 4px;border-radius:8px;font-size:11px;font-weight:bold;text-align:center;">إطفاء 115</a>
        <a href="tel:104" style="background:#1e293b;color:#fff;text-decoration:none;padding:7px 4px;border-radius:8px;font-size:11px;font-weight:bold;text-align:center;">نجدة 104</a>
        <a href="tel:440" style="background:#15803d;color:#fff;text-decoration:none;padding:7px 4px;border-radius:8px;font-size:11px;font-weight:bold;text-align:center;">مرور 440</a>
        <a href="tel:131" style="background:#4f46e5;color:#fff;text-decoration:none;padding:7px 4px;border-radius:8px;font-size:11px;font-weight:bold;text-align:center;">أمن 131</a>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
        <button onclick="openUniversalSettings()" style="padding:11px;background:#0f172a;color:#fff;border:none;border-radius:11px;font-size:13.5px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
          <span>⚙️</span><span>الضبط</span>
        </button>
        <button onclick="openAboutSlide()" style="padding:11px;background:#1e40af;color:#fff;border:none;border-radius:11px;font-size:13.5px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
          <span>ℹ️</span><span>من نحن</span>
        </button>
      </div>
    `;
    side.appendChild(box);
  }, 350);

  window.openAboutSlide = function() {
    let modal = document.getElementById("nawa_about_modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "nawa_about_modal";
      modal.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.7);z-index:999999;display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl;";
      modal.innerHTML = `
        <div style="background:#fff;border-radius:22px;width:100%;max-width:400px;height:82vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 35px rgba(0,0,0,0.3);">
          <div style="padding:12px 16px;background:#0f172a;color:#fff;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-weight:bold;font-size:14px;">ℹ️ عن التطبيق — Nawa AI • Jutsu-32</span>
            <button onclick="document.getElementById('nawa_about_modal').style.display='none'" style="border:none;background:#334155;color:#fff;border-radius:50%;width:28px;height:28px;font-weight:bold;cursor:pointer;">✕</button>
          </div>
          <iframe src="nawa_profile.html" style="flex:1;width:100%;border:none;" onerror="this.srcdoc='<div style=padding:20px;font-family:sans-serif;direction:rtl><h3>Nawa AI • Jutsu-32</h3><p>منظومة ذكاء اصطناعي متكاملة محمية بنواة سيبرانية فائقة وتعمل سحابياً ومحلياً.</p></div>'"></iframe>
        </div>
      `;
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";
  };

})();

// إضافة الـ 9 مظاهر (Themes) المستوحاة من مرجعك البصري إلى الضبط الشمولي
(function() {
  const THEMES = {
    light: { name: "نوا لايت", bg: "#f8fafc", card: "#ffffff", text: "#0f172a", accent: "#2563eb" },
    dark: { name: "نوا دارك", bg: "#070b14", card: "#0f172a", text: "#f8fafc", accent: "#38bdf8" },
    indigo: { name: "أزرق نيلي داكن", bg: "#090d1f", card: "#111936", text: "#e0e7ff", accent: "#60a5fa" },
    slate: { name: "لوح هادئ", bg: "#0f1c1e", card: "#16282b", text: "#ccfbf1", accent: "#5eead4" },
    aurora: { name: "أورورا جلاس", bg: "#120c24", card: "#1d1438", text: "#f3e8ff", accent: "#a855f7" },
    emerald: { name: "ورق البرشمان الزمردي", bg: "#f2efe4", card: "#fcfbf7", text: "#064e3b", accent: "#059669" },
    rose: { name: "الوحشية الجديدة", bg: "#fff5f7", card: "#ffffff", text: "#881337", accent: "#ec4899" },
    swiss: { name: "دار النشر السويسرية", bg: "#f7f5f0", card: "#ffffff", text: "#1c1917", accent: "#ea580c" },
    matrix: { name: "الوضع السيبراني", bg: "#030704", card: "#0a140d", text: "#dcfce7", accent: "#22c55e" }
  };

  window.setNawaTheme = function(key) {
    const t = THEMES[key] || THEMES.light;
    localStorage.setItem("nawa_theme", key);
    let el = document.getElementById("nawa_theme_css");
    if (!el) {
      el = document.createElement("style");
      el.id = "nawa_theme_css";
      document.head.appendChild(el);
    }
    el.textContent = `
      body, #chatBox { background: ${t.bg} !important; color: ${t.text} !important; }
      #sideDrawer, #nawa_apps_curtain, .drawer-item { background: ${t.card} !important; color: ${t.text} !important; border-color: ${t.accent}33 !important; }
    `;
  };

  const savedT = localStorage.getItem("nawa_theme");
  if (savedT) window.setNawaTheme(savedT);

  const origOpen = window.openUniversalSettings;
  window.openUniversalSettings = function() {
    origOpen();
    const modal = document.getElementById("nawa_settings_modal");
    const box = modal && modal.firstElementChild;
    if (box && !document.getElementById("nawa_themes_grid")) {
      const div = document.createElement("div");
      div.id = "nawa_themes_grid";
      div.style.cssText = "margin-bottom:12px;";
      div.innerHTML = `<label style="display:block;font-size:12px;color:#475569;margin-bottom:6px;">🎨 إعدادات المظهر (9 ثيمات):</label>` +
        `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">` +
        Object.entries(THEMES).map(([k, v]) => `<button type="button" onclick="setNawaTheme('${k}')" style="padding:6px 4px;border-radius:8px;border:1px solid ${v.accent};background:${v.bg};color:${v.text};font-size:10.5px;font-weight:bold;cursor:pointer;">${v.name}</button>`).join("") +
        `</div>`;
      const saveBtn = box.querySelector("button[onclick='saveUniversalSettings()']");
      if (saveBtn) box.insertBefore(div, saveBtn);
    }
  };
})();
