// Nawa AI • Jutsu-32 Specialized Engines & Tools Hub
(function() {
  if (document.getElementById("nawaToolsFab")) return;
  const fab = document.createElement("button");
  fab.id = "nawaToolsFab";
  fab.innerHTML = "⚡";
  fab.title = "محركات وأدوات النواة المتخصصة";
  Object.assign(fab.style, {
    position: "fixed", top: "14px", left: "50px", zIndex: "9999",
    width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #34d399",
    background: "rgba(10,15,28,0.85)", color: "#34d399", fontSize: "14px", cursor: "pointer"
  });

  const panel = document.createElement("div");
  Object.assign(panel.style, {
    display: "none", position: "fixed", inset: "0", zIndex: "10001",
    background: "rgba(5,10,20,0.94)", color: "#fff", padding: "18px",
    fontFamily: "sans-serif", direction: "rtl", overflowY: "auto"
  });

  panel.innerHTML = `
    <div style="max-width:440px;margin:15px auto;background:#0f172a;border:1px solid #34d399;border-radius:14px;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="margin:0;color:#34d399;">⚡ محركات وأدوات Jutsu-32</h3>
        <button id="nawaCloseTools" style="background:none;border:none;color:#f87171;font-size:20px;cursor:pointer;">✕</button>
      </div>
      <select id="nawaToolMode" style="width:100%;padding:10px;border-radius:8px;background:#1e293b;color:#fff;border:1px solid #334155;margin-bottom:10px;">
        <option value="TRANSLATE">🌐 محرك الترجمة الاحترافية (عربي ⇄ إنجليزي/تقني)</option>
        <option value="DECISION_SIM">🎯 محاكي القرارات والمخاطر (Decision Simulator)</option>
        <option value="RESEARCH">🔍 محرك البحث والتحليل العميق (Deep Logic)</option>
        <option value="AD_STUDIO">📢 استوديو صياغة الإعلانات الشاملة (Omni-Ad)</option>
        <option value="JOB_MATCH">💼 محرك المطابقة الوظيفية والسيرة (CV Matcher)</option>
        <option value="CYBER_SEAL">🛡️ الختم السايبراني وتوليد البصمة (SHA-256 Seal)</option>
      </select>
      <textarea id="nawaToolInput" rows="4" placeholder="اكتب النص المراد ترجمته أو المشروع أو القرار هنا..."
        style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#1e293b;color:#fff;border:1px solid #334155;margin-bottom:10px;"></textarea>
      <button id="nawaRunTool" style="width:100%;padding:11px;background:#34d399;color:#050a14;font-weight:bold;border:none;border-radius:8px;cursor:pointer;">تشغيل المحرك المتخصص</button>
      <pre id="nawaToolOutput" style="white-space:pre-wrap;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:12px;margin-top:12px;font-size:13px;color:#e2e8f0;min-height:60px;">النتيجة ستظهر هنا...</pre>
    </div>
  `;

  fab.style.display="none";fab.style.display="none";document.body.appendChild(fab);
  document.body.appendChild(panel);

  fab.onclick = () => panel.style.display = "block";
  document.getElementById("nawaCloseTools").onclick = () => panel.style.display = "none";

  document.getElementById("nawaRunTool").onclick = async () => {
    const mode = document.getElementById("nawaToolMode").value;
    const text = document.getElementById("nawaToolInput").value.trim();
    const out = document.getElementById("nawaToolOutput");
    if (!text) { out.innerText = "يرجى إدخال نص أولاً."; return; }
    out.innerText = "⏳ جاري المعالجة عبر شبكة الخوادم...";

    if (mode === "CYBER_SEAL") {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      out.innerText = `✅ تم توثيق البصمة السايبرانية:\nSHA-256: ${hex}\nالتوقيت: ${new Date().toISOString()}`;
      return;
    }

    const prompts = {
      TRANSLATE: `ترجم النص التالي ترجمة احترافية دقيقة تحافظ على المصطلحات التقنية والقانونية (إذا كان بالعربية ترجمه للإنجليزية، وإذا كان بأي لغة أخرى ترجمه للعربية الفصحى الواضحة): ${text}`,
      DECISION_SIM: `قم بمحاكاة هندسية وعملية للقرار أو الفكرة التالية: اذكر 3 سيناريوهات (الأفضل، الواقعي، والأسوأ)، ونقاط القوة والمخاطر، والتوصية النهائية المباشرة: ${text}`,
      RESEARCH: `حلل الموضوع التالي بعمق ودقة هندسية مع ذكر النقاط العملية: ${text}`,
      AD_STUDIO: `اكتب 3 صيغ إعلانية احترافية وجذابة (منشور فيسبوك، منشور لينكدإن، ورسالة تيليغرام قصيرة) للمنتج أو المشروع التالي: ${text}`,
      JOB_MATCH: `حلل المهارات والخبرات التالية ولخص أبرز الوظائف المناسبة مع كتابة رسالة تقديم احترافية مختصرة: ${text}`
    };

    const routeType = (mode === "TRANSLATE") ? "FAST_CHAT" : "DEEP_LOGIC";
    if (window.NawaProGateway) {
      const res = await window.NawaProGateway.executeSmart(prompts[mode], routeType);
      out.innerText = `[المحرك: ${res.engine}]\n\n${res.response}`;
    } else {
      out.innerText = "بوابة المحركات قيد التهيئة.";
    }
  };
})();
