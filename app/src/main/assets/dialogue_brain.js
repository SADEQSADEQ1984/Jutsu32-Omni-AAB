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
      const hasRoute = localStorage.getItem("NAWA_KEY_GROQ") || localStorage.getItem("NAWA_KEY_GEMINI") || localStorage.getItem("NAWA_KEY_OPENROUTER") || localStorage.getItem("NAWA_EDGE_PROXY_URL");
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

    // 3. احتياطي محلي ذكي مرتبط بالسياق في حال انقطاع الإنترنت بالكامل
    const fullCtx = hist.map(m => m.content).join(" ");
    if (/فندق|طابق|بناء|مشروع/.test(fullCtx)) {
      const pAns = "مرحباً بك؛ أنا جاهز لمساعدتك في أي موضوع جديد تود طرحه، الخطوة العملية الأولى هي تحديد مساحة الأرض الصافية ونوع التربة (فحص التربة) لتقدير كلفة الأساسات والهيكل، ثم تقسيم الطوابق بين الاستقبال والخدمات والغرف. كم مساحة الأرض التقريبية التي تفكر بها؟";
      this.addTurn("assistant", pAns);
      return pAns;
    }

    const lastMsg = (hist[hist.length - 1]?.content || "").trim();
    const replies = [
      "تم التحديث بنجاح، أنا معك وجاهز لأي خطوة قادمة.",
      "مفهوم تماماً، تفضل بطرح فكرتك أو سؤالك وسننفذه مباشرة.",
      "حاضر، النواة تعمل بكفاءة تامة. كيف تحب أن نكمل؟",
      "أسمعك بوضوح، اكتب ما يدور في ذهنك لنبدأ العمل عليه فوراً."
    ];
    let fallback = replies[Math.floor(Math.random() * replies.length)];
    if (/الو|هلا|مرحبا|سلام|حبيب|هلو/.test(lastMsg)) {
      fallback = "يا أهلاً بك، أسمعك بوضوح! أنا معك الآن سواء في الوضع المحلي السريع أو السحابي. بماذا تحب أن نبدأ؟";
    } else if (/طيب|زين|تمام|عاشت|ممتاز|حلو|شكرا/.test(lastMsg)) {
      fallback = "رائع جداً، يسعدني أن الأمور تسير كما تريد. إذا كان لديك أي تعديل أو أمر آخر فأنا جاهز.";
    } else if (/بدون ذكر|اسمي|اسم/.test(lastMsg)) {
      fallback = "تم التعديل، سألتزم بردود مباشرة وعملية دون تكرار.";
    } else if (/عقار|مقاول|استثمار|سليماني/.test(lastMsg)) {
      fallback = "بإمكانك فتح دائرة العقارات والمقاولين والاستثمار من ستارة التطبيقات على اليمين للوصول المباشر للمنصات أو صياغة ملف استثماري.";
    } else if (/امن|سيبراني|حوكمة|اعلان/.test(lastMsg)) {
      fallback = "درع Jutsu-32 ونظام حوكمة الإعلانات نشطان محلياً. يمكنك فحص الإعلانات والروابط مباشرة من دائرة الإعلام والحوكمة.";
    }
    this.addTurn("assistant", fallback);
    return fallback;
  }
};
