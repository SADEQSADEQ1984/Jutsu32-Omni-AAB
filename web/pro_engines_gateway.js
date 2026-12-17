// Nawa AI • Jutsu-32 Multi-Cloud Mesh & Failover Gateway
window.NawaProGateway = {
  engines: {
    local_sovereign: { name: "Jutsu-32 On-Device LLM", role: "OFFLINE_CORE", priority: 1, active: true },
    gemini_pro:      { name: "Google Gemini Pro", role: "MULTIMODAL_DEEP", priority: 2, keyStorage: "NAWA_KEY_GEMINI" },
    groq_fast:       { name: "Groq Ultra-Fast Edge", role: "NANO_LATENCY", priority: 3, keyStorage: "NAWA_KEY_GROQ" },
    cloudflare_ai:   { name: "Cloudflare Workers AI", role: "DISTRIBUTED_MESH", priority: 4, keyStorage: "NAWA_KEY_CLOUDFLARE" },
    azure_vision:    { name: "Microsoft Azure Vision & OCR", role: "DOC_VERIFY", priority: 5, keyStorage: "NAWA_KEY_AZURE" },
    openai_gpt:      { name: "OpenAI GPT-4o", role: "GENERAL_REASONING", priority: 6, keyStorage: "NAWA_KEY_OPENAI" },
    deepseek_r1:     { name: "DeepSeek Reasoning", role: "LOGIC_SOLVER", priority: 7, keyStorage: "NAWA_KEY_DEEPSEEK" }
  },

  setApiKey(engineId, apiKey) {
    const eng = this.engines[engineId];
    if (eng && eng.keyStorage) {
      localStorage.setItem(eng.keyStorage, apiKey.trim());
      return true;
    }
    return false;
  },

  // 0. الخادم الوسيط السحابي (يخدم المستخدمين دون كشف مفاتيحك)
  async callEdgeProxy(prompt, taskType = "GENERAL") {
    const DEFAULT_CLOUD_EDGE = "/.netlify/functions/chat";
    const proxyUrl = localStorage.getItem("NAWA_EDGE_PROXY_URL") || DEFAULT_CLOUD_EDGE;
    if (!proxyUrl) return null;
    const deviceId = localStorage.getItem("NAWA_DEV_ID") || (() => {
      const id = "DEV-" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem("NAWA_DEV_ID", id);
      return id;
    })();
    const tier = localStorage.getItem("NAWA_USER_TIER") || "FREE";
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(proxyUrl, { signal: ctrl.signal,
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, taskType, userTier: tier, deviceId })
    });
    clearTimeout(tid);
    const d = await res.json();
    if (d?.error === "DAILY_QUOTA_EXCEEDED") return "⚠️ استهلكت حصتك اليومية المجانية (15 طلباً). قم بالترقية إلى باقة Pro للاستخدام غير المحدود.";
    return d?.response || null;
  },

  // 1. دالة خادم Google Gemini المتخصصة (تحليل عميق ووسائط)
  async callGemini(prompt, key) {
    const res = await fetch(`https://googleapis.com{key}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const d = await res.json();
    return d?.candidates?.[0]?.content?.parts?.[0]?.text || null;
  },

  // 2. دالة خادم Groq السريعة (استجابة فورية بأقل زمن تأخير)
  async callGroq(prompt, key) {
    const res = await fetch("https://groq.com", {
      method: "POST", headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
      body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: prompt }] })
    });
    const d = await res.json();
    return d?.choices?.[0]?.message?.content || null;
  },

  // 3. دالة خادم Cloudflare الموزع (مرآة سحابية مقاومة للانقطاع)
  async callCloudflare(prompt, key) {
    const [accId, token] = key.includes(":") ? key.split(":") : ["", key];
    if (!accId) return null;
    const res = await fetch(`https://cloudflare.com{accId}/ai/run/@cf/meta/llama-3.1-8b-instruct`, {
      method: "POST", headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
      body: JSON.stringify({ messages: [{ role: "user", content: prompt }] })
    });
    const d = await res.json();
    return d?.result?.response || null;
  },

  // 4. دالة خادم Microsoft Azure المتخصصة (تدقيق الوثائق والأنظمة المؤسسية)
  async callAzure(prompt, key) {
    const [endpoint, apiKey] = key.includes("|") ? key.split("|") : ["", key];
    if (!endpoint) return null;
    const res = await fetch(endpoint, {
      method: "POST", headers: { "Content-Type": "application/json", "api-key": apiKey },
      body: JSON.stringify({ messages: [{ role: "user", content: prompt }] })
    });
    const d = await res.json();
    return d?.choices?.[0]?.message?.content || null;
  },

  // 5. دالة النواة المحلية (تعمل دون إنترنت كخط دفاع أخير)
  callLocalSovereign(prompt) {
    if (window.JutsuShield && typeof window.JutsuShield.generateOfflineReply === "function") {
      const reply = window.JutsuShield.generateOfflineReply(prompt);
      if (reply && reply.trim().length > 0) return reply;
    }
    return `[JUTSU-32 OFFLINE CORE]: النواة السايبرانية نشطة. ضع ملف nawa_sovereign_model.bin لتفعيل التوليد اللغوي الكامل دون إنترنت.`;
  },

  getOptimalChain(taskType = "GENERAL") {
    const priorityMap = {
      VISION_DOC: ["azure_vision", "gemini_pro", "local_sovereign"],
      FAST_CHAT:  ["groq_fast", "cloudflare_ai", "gemini_pro", "local_sovereign"],
      DEEP_LOGIC: ["gemini_pro", "groq_fast", "cloudflare_ai", "local_sovereign"],
      GENERAL:    ["gemini_pro", "groq_fast", "cloudflare_ai", "azure_vision", "local_sovereign"]
    };
    const chain = priorityMap[taskType] || priorityMap.GENERAL;
    return chain.filter(id => id === "local_sovereign" || !!localStorage.getItem(this.engines[id]?.keyStorage));
  },

  // الموجه التنفيذي المرادف: يمر على الدوال بالترتيب وينتقل فوراً عند التعثر
  async executeSmart(prompt, taskType = "GENERAL") {
    const chain = this.getOptimalChain(taskType);
    const runners = {
      gemini_pro: (k) => this.callGemini(prompt, k),
      groq_fast: (k) => this.callGroq(prompt, k),
      cloudflare_ai: (k) => this.callCloudflare(prompt, k),
      azure_vision: (k) => this.callAzure(prompt, k),
      local_sovereign: () => this.callLocalSovereign(prompt)
    };

    const proxyReply = await this.callEdgeProxy(prompt, taskType);
    if (proxyReply) return { engine: "sovereign_edge_proxy", response: proxyReply };
    for (const id of chain) {
      try {
        const key = localStorage.getItem(this.engines[id]?.keyStorage);
        const reply = await runners[id](key);
        if (reply) return { engine: id, response: reply };
      } catch (e) { /* الانتقال التلقائي للدالة المرادفة التالية */ }
    }
    return { engine: "local_sovereign", response: this.callLocalSovereign(prompt) };
  },

  getStatus() {
    const hasBridge = !!window.JutsuShield;
    const shield = (hasBridge && window.JutsuShield.isShieldActive()) ? "ACTIVE" : "WEB_SANDBOX";
    const localModel = (hasBridge && window.JutsuShield.isLocalModelLoaded()) ? "LOADED" : "STANDBY";
    return {
      cyberShield: shield,
      sovereignLocalModel: localModel,
      activeChain: this.getOptimalChain("GENERAL"),
      geminiConfigured: !!localStorage.getItem("NAWA_KEY_GEMINI"),
      groqConfigured: !!localStorage.getItem("NAWA_KEY_GROQ"),
      cloudflareConfigured: !!localStorage.getItem("NAWA_KEY_CLOUDFLARE"),
      azureConfigured: !!localStorage.getItem("NAWA_KEY_AZURE"),
      openaiConfigured: !!localStorage.getItem("NAWA_KEY_OPENAI"),
      deepseekConfigured: !!localStorage.getItem("NAWA_KEY_DEEPSEEK")
    };
  }
};
