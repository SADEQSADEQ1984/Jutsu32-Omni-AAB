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

  // موجه التبديل الذكي بين الخوادم حسب التخصص والجاهزية
  getOptimalChain(taskType = "GENERAL") {
    const priorityMap = {
      VISION_DOC: ["azure_vision", "gemini_pro", "openai_gpt", "local_sovereign"],
      FAST_CHAT:  ["groq_fast", "cloudflare_ai", "gemini_pro", "local_sovereign"],
      DEEP_LOGIC: ["gemini_pro", "deepseek_r1", "openai_gpt", "local_sovereign"],
      GENERAL:    ["gemini_pro", "groq_fast", "cloudflare_ai", "azure_vision", "openai_gpt", "local_sovereign"]
    };
    const chain = priorityMap[taskType] || priorityMap.GENERAL;
    return chain.filter(id => id === "local_sovereign" || !!localStorage.getItem(this.engines[id]?.keyStorage));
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
