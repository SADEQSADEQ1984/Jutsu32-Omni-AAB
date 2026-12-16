// Nawa AI • Jutsu-32 Specialized Engines & Tools Hub
(function() {
  if (document.getElementById("nawaToolsFab")) return;
  const fab = document.createElement("button");
  fab.id = "nawaToolsFab";
  fab.style.display = "none";

  const panel = document.createElement("div");
  Object.assign(panel.style, {
    display: "none", position: "fixed", inset: "0", zIndex: "10001",
    background: "rgba(15,23,42,0.85)", color: "#0f172a", padding: "16px",
    fontFamily: "system-ui, -apple-system, sans-serif", direction: "rtl", overflowY: "auto"
  });

  panel.innerHTML = `
    <div style="max-width:440px;margin:15px auto;background:#ffffff;border:1px solid #cbd5e1;border-radius:18px;padding:18px;box-shadow:0 20px 40px rgba(0,0,0,0.3);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="margin:0;color:#1d4ed8;font-size:16px;font-weight:900;">⚡ محركات وأدوات Jutsu-32</h3>
        <button id="nawaCloseTools" style="background:#f1f5f9;border:none;color:#0f172a;width:30px;height:30px;border-radius:50%;font-size:16px;font-weight:bold;cursor:pointer;">✕</button>
      </div>
      <select id="nawaToolMode" style="width:100%;padding:10px;border-radius:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;font-weight:800;margin-bottom:10px;">
        <option value="TRANSLATE">🌐 محرك الترجمة الاحترافية (عربي ⇄ إنجليزي/تقني)</option>
        <option value="DECISION_SIM">🎯 محاكي القرارات والمخاطر (Decision Simulator)</option>
        <option value="RESEARCH">🔍 محرك البحث والتحليل العميق (Deep Logic)</option>
        <option value="AD_STUDIO">📢 استوديو صياغة الإعلانات الشاملة (Omni-Ad)</option>
        <option value="JOB_MATCH">💼 محرك المطابقة الوظيفية والسيرة (CV Matcher)</option>
        <option value="CYBER_SEAL">🛡️ الختم السايبراني وتوليد البصمة (SHA-256 Seal)</option>
      </select>
      <textarea id="nawaToolInput" rows="4" placeholder="اكتب النص أو الفكرة أو السيرة الذاتية هنا..."
        style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;font-weight:700;margin-bottom:10px;"></textarea>
      <button id="nawaRunTool" style="width:100%;padding:11px;background:#1d4ed8;color:#ffffff;font-weight:900;border:none;border-radius:10px;cursor:pointer;font-size:14px;">تشغيل المحرك المتخصص</button>
      <pre id="nawaToolOutput" style="white-space:pre-wrap;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:10px;padding:12px;margin-top:12px;font-size:13.5px;font-weight:700;color:#000000;min-height:70px;line-height:1.6;">النتيجة ستظهر هنا...</pre>
      <div style="display:flex;gap:8px;margin-top:10px;">
        <button id="nawaCopyToolOut" style="flex:1;padding:9px;background:#e2e8f0;color:#0f172a;border:none;border-radius:8px;font-weight:800;font-size:12.5px;cursor:pointer;">📋 نسخ النتيجة</button>
        <button id="nawaSendToolToChat" style="flex:1;padding:9px;background:#0f172a;color:#ffffff;border:none;border-radius:8px;font-weight:800;font-size:12.5px;cursor:pointer;">💬 نقل للمحادثة</button>
      </div>
    </div>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  fab.onclick = () => panel.style.display = "block";
  document.getElementById("nawaCloseTools").onclick = () => panel.style.display = "none";

  document.getElementById("nawaCopyToolOut").onclick = () => {
    const txt = document.getElementById("nawaToolOutput").innerText;
    if (navigator.clipboard) navigator.clipboard.writeText(txt);
    alert("✅ تم نسخ النتيجة بنجاح");
  };

  document.getElementById("nawaSendToolToChat").onclick = () => {
    const txt = document.getElementById("nawaToolOutput").innerText;
    panel.style.display = "none";
    if (typeof appendMsg === "function" && txt && !txt.startsWith("النتيجة")) {
      appendMsg("ai", txt);
      window.NawaDialogueBrain?.addTurn("assistant", txt);
    }
  };

  document.getElementById("nawaRunTool").onclick = async () => {
    const mode = document.getElementById("nawaToolMode").value;
    const text = document.getElementById("nawaToolInput").value.trim();
    const out = document.getElementById("nawaToolOutput");
    if (!text) { out.innerText = "⚠️ يرجى إدخال نص أو بيانات أولاً."; return; }
    out.innerText = "⏳ جاري المعالجة الذكية...";

    if (mode === "CYBER_SEAL") {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      out.innerText = `✅ تم توثيق البصمة السايبرانية (SHA-256):\n${hex}\nالتوقيت: ${new Date().toISOString()}`;
      return;
    }

    const prompts = {
      TRANSLATE: `ترجم النص التالي ترجمة احترافية دقيقة تحافظ على المصطلحات التقنية والقانونية (إذا كان بالعربية ترجمه للإنجليزية، وإذا كان بأي لغة أخرى ترجمه للعربية الفصحى الواضحة):\n${text}`,
      DECISION_SIM: `قم بمحاكاة هندسية وعملية للقرار أو الفكرة التالية: اذكر 3 سيناريوهات (الأفضل، الواقعي، والأسوأ)، ونقاط القوة والمخاطر، والتوصية النهائية المباشرة:\n${text}`,
      RESEARCH: `حلل الموضوع التالي بعمق ودقة هندسية مع ذكر النقاط العملية القابلة للتنفيذ:\n${text}`,
      AD_STUDIO: `اكتب 3 صيغ إعلانية احترافية وجذابة (منشور فيسبوك، منشور لينكدإن، ورسالة تيليغرام قصيرة) للمنتج أو المشروع التالي:\n${text}`,
      JOB_MATCH: `حلل المهارات والخبرات التالية ولخص أبرز الوظائف المناسبة مع كتابة رسالة تقديم احترافية مختصرة:\n${text}`
    };

    if (window.NawaDialogueBrain) {
      const ans = await window.NawaDialogueBrain.askLiveDialogue(prompts[mode]);
      out.innerText = ans;
    } else {
      out.innerText = "تعذر الوصول لمحرك التحليل.";
    }
  };
})();
