// Nawa AI • Jutsu-32 Autonomous OTA Self-Healing & Sync Core
window.NawaOTACore = {
  repoBase: "https://raw.githubusercontent.com/SADEQSADEQ1984/Jutsu32-Omni-AAB/main/app/src/main/assets",
  modules: ["pro_engines_gateway.js", "vault_ui.js", "omni_tools_hub.js", "subscription_core.js", "unified_dock.js", "cyber_cube.js", "editorial_chat.js"],

  async syncNow() {
    if (!navigator.onLine) return { status: "OFFLINE_MODE", updated: 0 };
    let updatedCount = 0;
    const report = [];

    for (const mod of this.modules) {
      try {
        const res = await fetch(`${this.repoBase}/${mod}?t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) continue;
        const code = await res.text();
        // التحقق من سلامة البنية قبل الاعتماد (Cyber Gatekeeper)
        if (code && code.length > 200 && (code.includes("NawaProGateway") || code.includes("nawaSaveKeys"))) {
          const prev = localStorage.getItem(`NAWA_OTA_${mod}`);
          if (prev !== code) {
            localStorage.setItem(`NAWA_OTA_${mod}`, code);
            updatedCount++;
            report.push(mod);
          }
        }
      } catch (e) { /* استمرار العمل بصمت عند تعثر الشبكة */ }
    }

    const summary = {
      status: updatedCount > 0 ? "HEALED_AND_UPDATED" : "UP_TO_DATE",
      updated: updatedCount,
      files: report,
      lastCheck: new Date().toISOString()
    };
    localStorage.setItem("NAWA_OTA_HEALTH", JSON.stringify(summary));
    return summary;
  },

  applyCachedModules() {
    for (const mod of this.modules) {
      const cached = localStorage.getItem(`NAWA_OTA_${mod}`);
      if (cached) {
        try { (new Function(cached))(); } catch (e) {}
      }
    }
  }
};

// تطبيق التحديثات المحفوظة فوراً عند الإقلاع، ثم الفحص الصامت في الخلفية
window.NawaOTACore.applyCachedModules();
window.addEventListener("online", () => window.NawaOTACore.syncNow());
setTimeout(() => window.NawaOTACore.syncNow(), 3000);
