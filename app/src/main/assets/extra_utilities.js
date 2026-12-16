// Nawa AI • Jutsu-32 Clean Extra Modules (Account, GPS Compass, Smart Alarm, Screen Export)
(function() {
  const slot = document.getElementById("extraAppsSlot");
  if (!slot) return;

  slot.innerHTML = `
    <div class="drawer-item" onclick="J32Extras.openProfile()">👤 الحساب الشخصي والباقة</div>
    <div class="drawer-item" onclick="J32Extras.openCompassGPS()">🧭 البوصلة وتحديد الموقع (GPS)</div>
    <div class="drawer-item" onclick="J32Extras.openAlarm()">⏰ منبه المهام الذكي</div>
    <div class="drawer-item" onclick="J32Extras.saveScreenShot()">📸 حفظ سجل الشاشة والحوار</div>
  `;

  window.J32Extras = {
    openProfile() {
      toggleDrawer(false);
      const name = localStorage.getItem("J32_USER_NAME") || "مستخدم Jutsu-32";
      const plan = window.NawaSubscription?.getPlanSummary?.() || { deviceId: "J32-CORE", badge: "الباقة القياسية" };
      const newName = prompt(`👤 الحساب الشخصي\nالاسم الحالي: ${name}\nمعرف الجهاز: ${plan.deviceId}\nالباقة: ${plan.badge}\n\nاكتب اسماً جديداً للتعديل أو اتركه فارغاً:`, name);
      if (newName && newName.trim()) {
        localStorage.setItem("J32_USER_NAME", newName.trim());
        appendMsg("ai", `✅ تم تحديث اسم الحساب الشخصي إلى: ${newName.trim()}`);
      }
    },

    openCompassGPS() {
      toggleDrawer(false);
      const box = appendMsg("ai", "🧭 جاري تحديد الإحداثيات الجغرافية واتجاه البوصلة...");
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          pos => {
            const { latitude, longitude, accuracy } = pos.coords;
            box.textContent = `🧭 الموقع الجغرافي النشط (GPS):\n• خط العرض: ${latitude.toFixed(5)}\n• خط الطول: ${longitude.toFixed(5)}\n• دقة التحديد: ${Math.round(accuracy)} متر`;
          },
          () => { box.textContent = "🧭 تعذر الوصول لمستشعر GPS؛ تأكد من تفعيل خدمة الموقع في الهاتف."; },
          { enableHighAccuracy: true, timeout: 6000 }
        );
      } else {
        box.textContent = "🧭 مستشعر GPS غير مدعوم في هذا المتصفح.";
      }
    },

    openAlarm() {
      toggleDrawer(false);
      const mins = prompt("⏰ منبه المهام الذكي\nبعد كم دقيقة تريد التنبيه؟ (مثال: 5 أو 15):", "5");
      const m = parseFloat(mins);
      if (!isNaN(m) && m > 0) {
        const note = prompt("اكتب عنوان التذكير:", "موعد متابعة المشروع") || "تنبيه منبه Jutsu-32";
        appendMsg("ai", `⏰ تم ضبط المنبه بعد ${m} دقيقة للتذكير بـ: (${note})`);
        setTimeout(() => {
          if (typeof speakArabic === "function") speakArabic("تنبيه المنبه: " + note);
          alert("⏰ تنبيه المنبه:\n" + note);
        }, m * 60000);
      }
    },

    saveScreenShot() {
      toggleDrawer(false);
      const text = document.getElementById("chatArea")?.innerText || "";
      if (!text.trim()) { appendMsg("ai", "📸 الشاشة فارغة حالياً ولا يوجد حوار لحفظه."); return; }
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `Jutsu32-Screen-${Date.now()}.txt`;
      a.click();
      appendMsg("ai", "📸 تم التقاط وحفظ محتوى الشاشة والحوار في ملف نصي بنجاح.");
    }
  };
})();
