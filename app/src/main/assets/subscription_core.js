// Nawa AI • Jutsu-32 Freemium & Pro Subscription Engine
window.NawaSubscription = {
  dailyLimit: 15,

  getDeviceId() {
    let id = localStorage.getItem("NAWA_DEV_ID");
    if (!id) {
      id = "J32-" + Math.random().toString(36).substring(2, 10).toUpperCase();
      localStorage.setItem("NAWA_DEV_ID", id);
    }
    return id;
  },

  getTier() {
    return localStorage.getItem("NAWA_USER_TIER") || "FREE";
  },

  // تفعيل اشتراك Pro بكود موثق أو عبر بوابة الدفع
  activateProCode(code) {
    const clean = (code || "").trim().toUpperCase();
    if (clean.startsWith("J32-PRO-") && clean.length >= 14) {
      localStorage.setItem("NAWA_USER_TIER", "PRO");
      localStorage.setItem("NAWA_PRO_LICENSE", clean);
      return { ok: true, msg: "✅ تم تفعيل باقة Jutsu-32 PRO غير المحدودة بنجاح!" };
    }
    return { ok: false, msg: "❌ كود التفعيل غير صالح. الصيغة المطلوبة: J32-PRO-XXXXXX" };
  },

  getPlanSummary() {
    const tier = this.getTier();
    return {
      deviceId: this.getDeviceId(),
      tier,
      badge: tier === "PRO" ? "👑 مشترك PRO (غير محدود)" : "🆓 الباقة المجانية (15 طلب/يوم)"
    };
  }
};
