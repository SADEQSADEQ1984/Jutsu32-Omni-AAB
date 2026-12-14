// Nawa AI • Jutsu-32 Sovereign & Global Pro-Engines Gateway
window.NawaProGateway = {
  engines: {
    local_sovereign: { name: "Jutsu-32 On-Device LLM", priority: 1, active: true },
    gemini_pro: { name: "Google Gemini Pro", priority: 2, keyStorage: "NAWA_KEY_GEMINI" },
    openai_gpt: { name: "OpenAI GPT-4o", priority: 3, keyStorage: "NAWA_KEY_OPENAI" },
    deepseek_r1: { name: "DeepSeek Reasoning", priority: 4, keyStorage: "NAWA_KEY_DEEPSEEK" }
  },
  setApiKey(engineId, apiKey) {
    const eng = this.engines[engineId];
    if (eng && eng.keyStorage) {
      localStorage.setItem(eng.keyStorage, apiKey.trim());
      return true;
    }
    return false;
  },
  getStatus() {
    const shield = (window.JutsuShield && window.JutsuShield.isShieldActive()) ? "ACTIVE" : "WEB_SANDBOX";
    const localModel = (window.JutsuShield && window.JutsuShield.isLocalModelLoaded()) ? "LOADED" : "STANDBY";
    return {
      cyberShield: shield,
      sovereignLocalModel: localModel,
      geminiConfigured: !!localStorage.getItem("NAWA_KEY_GEMINI"),
      openaiConfigured: !!localStorage.getItem("NAWA_KEY_OPENAI"),
      deepseekConfigured: !!localStorage.getItem("NAWA_KEY_DEEPSEEK")
    };
  }
};
