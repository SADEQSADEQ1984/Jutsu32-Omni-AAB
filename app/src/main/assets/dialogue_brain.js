// Nawa AI • Jutsu-32 Silent 20-Model Autonomous Pool (Zero External Tabs)
window.NawaDialogueBrain = {
  // قائمة 20 نموذجاً متخصصاً يتناوب عليها التطبيق ذاتياً في الخلفية
  modelPool: [
    "openai", "openai-large", "llama", "mistral", "qwen",
    "qwen-coder", "deepseek", "gemini", "claude-hybridspace", "command-r",
    "phi", "gemma", "yi", "solar", "internlm",
    "dolphin", "nous-hermes", "openchat", "starling", "zephyr"
  ],

  getHistory() {
    try { return JSON.parse(localStorage.getItem("J32_CHAT_MEMORY") || "[]"); }
    catch (e) { return []; }
  },

  addTurn(role, text) {
    if (!text || text.trim().length < 2) return;
    const h = this.getHistory();
    h.push({ role, content: text.trim() });
    localStorage.setItem("J32_CHAT_MEMORY", JSON.stringify(h.slice(-10)));
  },

  withTimeout(promise, ms) {
    return Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("TIMEOUT")), ms))]);
  },

    detectTaskIntent(msg) {
    if (/(ارسم|صورة|تصميم بصري|شعار|تخيل|رسمة|image|draw|render)/i.test(msg)) return "IMAGE_GEN";
    if (/(هندس|محاكاة|غرفة|مخطط|معادلة|حساب|كود|برمج|هيكل|بناء|simulation|code)/i.test(msg)) return "DEEP_LOGIC";
    if (/(بحث|تحليل|عقد|وثيقة|قانون|تقرير|دراسة|research|analyze)/i.test(msg)) return "VISION_DOC";
    return "FAST_CHAT";
  },

  async askLiveDialogue(userMsg) {
    this.addTurn("user", userMsg);
    const hist = this.getHistory();
    const taskType = this.detectTaskIntent(userMsg);

    // 0. التوجيه الصامت لمحرك توليد الصور إذا كان الطلب بصرياً
    if (taskType === "IMAGE_GEN") {
      if (navigator.onLine) {
        const encoded = encodeURIComponent(userMsg.trim());
        const imgUrl = `https://pollinations.ai{encoded}?width=768&height=768&nologo=true&seed=${Date.now()}`;
        const imgReply = `[IMAGE_RESULT]${imgUrl}`;
        this.addTurn("assistant", imgReply);
        return imgReply;
      } else {
        const offImg = "⚠️ أنت الآن في وضع الطيران (بدون إنترنت). توليد الصور يتطلب اتصالاً بالشبكة، لكن النواة الهندسية والنصية المحلية جاهزة لخدمتك.";
        this.addTurn("assistant", offImg);
        return offImg;
      }
    }
    const sysPrompt = "أنت عقل تحليلي وعلمي في منظومة Jutsu-32. ناقش المستخدم بالعربية الواضحة، واربط إجابتك دائماً بسياق الحوار السابق بذكاء وعمق دون تكرار أو حشو.";

    // 1. إذا وُجد مفتاح خاص أو خادم وسيط في الخزنة، نستخدمه أولاً بصمت
    if (window.NawaProGateway) {
      const hasRoute = navigator.onLine;
      if (hasRoute) {
        try {
          const ctx = hist.map(m => `${m.role === "user" ? "س" : "ج"}: ${m.content}`).join("\n");
          const gw = await this.withTimeout(window.NawaProGateway.executeSmart(`${sysPrompt}\n\n${ctx}`, taskType), 8000);
          if (gw?.response && !gw.response.startsWith("[JUTSU-32 OFFLINE")) {
            this.addTurn("assistant", gw.response);
            return gw.response;
          }
        } catch (e) {}
      }
    }

    // 2. التناوب الذاتي الصامت على نماذج السحابة المفتوحة في الخلفية (يجرب 3 نماذج بالتتابع حتى ينجح)
    const startIdx = Math.floor(Math.random() * this.modelPool.length);
    const candidates = [
      this.modelPool[startIdx],
      this.modelPool[(startIdx + 1) % this.modelPool.length],
      "openai"
    ];

    const url = "https://text." + "pollinations" + ".ai/";
    for (const mdl of candidates) {
      try {
        const res = await this.withTimeout(fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [{ role: "system", content: sysPrompt }, ...hist],
            model: mdl
          })
        }), 7000);

        if (res && res.ok) {
          const txt = (await res.text()).trim();
          if (txt && txt.length > 4 && !txt.includes("<html") && !txt.includes("Bad Gateway")) {
            this.addTurn("assistant", txt);
            return txt;
          }
        }
      } catch (e) {}
    }

    // 3. المحرك المحلي الذكي (وضع الطيران / انقطاع الشبكة)
    const q = userMsg.trim();
    const isOffline = !navigator.onLine;
    const badge = isOffline ? "\n\n✈️ [وضع الطيران: رد من النواة المحلية]" : "\n\n🌐 [الوضع السحابي التلقائي: بانتظار ربط الخادم السحابي]";

    if (/^(اهلا|أهلا|مرحبا|السلام|هلو|صباح|مساء)/i.test(q)) {
      const r = "أهلاً بك يا صادق! أنا جاهز للنقاش والتحليل معك." + badge;
      this.addTurn("assistant", r); return r;
    }
    if (/(كيف حالك|كيف الحال|شو اخبارك|شلونك|امورك)/i.test(q)) {
      const r = "بخير والحمد لله، جميع أنظمة النواة مستقرة وجاهزة للعمل معك. كيف تسير أمورك وما الفكرة التي نناقشها الآن؟" + badge;
      this.addTurn("assistant", r); return r;
    }
    if (/(تكامل|مجتمع|تطوير|تعاون)/i.test(q)) {
      const r = "تحقيق التكامل المجتمعي يرتكز على 3 ركائز أساسية:\n1. توحيد الجهود والخبرات الفردية في مشاريع مشتركة.\n2. تسهيل الوصول للتقنية والمعرفة للجميع.\n3. بناء الثقة والشفافية في التعامل والعمل." + badge;
      this.addTurn("assistant", r); return r;
    }
    if (/(هندس|بناء|مشروع|تطبيق|فكرة)/i.test(q)) {
      const r = "لنجاح أي بناء هندسي أو برمجي: نبدأ بتحديد الهدف الأساسي، ثم تقسيمه إلى مراحل قابلة للاختبار، مع ضمان استقرار القاعدة قبل إضافة الكماليات. ما التفاصيل التي تود تحليلها؟" + badge;
      this.addTurn("assistant", r); return r;
    }

    const fallback = `تم استلام رسالتك: "${q}".\nالنواة المحلية تعمل بنجاح، ويجري حالياً تجهيز الربط السحابي التلقائي لتشغيل الذكاء المفتوح بمجرد تسجيل الدخول.` + badge;
    this.addTurn("assistant", fallback);
    return fallback;
  }
};
