const NawaCore = {
  sectors: [
    {id:"lib", name:"📚 المكتبة العامة والكتب", chips:[
      {t:"📖 تلخيص أي كتاب كامل في نقاط مركزة", q:"لخص لي أهم الأفكار والدروس المستفادة من كتاب:"},
      {t:"🔍 ترشيح أفضل الكتب في مجالي", q:"رشح لي أفضل 5 كتب عالمية وعربية في مجالي مع نبذة عن كل كتاب"},
      {t:"🌐 فتح المكتبة الرقمية للكتب المجانية", url:"https://hindawi.org"}
    ]},

    {id:"gen", bg:"#f1f5f9", bd:"#94a3b8", cl:"#0f172a", name:"🌐 الموجه العام", chips:[
      {t:"💡 تحليل جدوى مشروع تقني في البصرة", q:"حلل لي جدوى مشروع تقني في البصرة"},
      {t:"🚀 تخطيط وتطوير ابتكار جديد", q:"اقترح خطة عمل متكاملة لابتكار جديد"}
    ]},
    {id:"music", bg:"#f3e8ff", bd:"#c084fc", cl:"#6b21a8", name:"🎵 الموسيقى والصوتيات", smartFeed:"music", chips:[
      {t:"🎧 مقترحات صوتية وموسيقى حسب اهتماماتي", q:"بناءً على اهتماماتي وسجل بحثي، رشح لي قوائم موسيقى أو بودكاست تناسب جوي الحالي:"},
      {t:"🧘 صوتيات للتركيز العميق والعمل الهندسي", q:"اقترح أفضل مقاطع الصوت الهادئة لزيادة التركيز أثناء العمل والدراسة"},
      {t:"🌐 فتح منصة استماع وبودكاست", url:"https://soundcloud.com"}
    ]},
    {id:"video", bg:"#fee2e2", bd:"#f87171", cl:"#991b1b", name:"🎬 مقاطع الفيديو الذكية", smartFeed:"video", chips:[
      {t:"🔥 مقاطع مقترحة لك حسب آخر عمليات بحثك", q:"بناءً على المواضيع التي أبحث عنها دائماً، اقترح لي أهم 5 مقاطع فيديو وشروحات تفيدني الآن:"},
      {t:"🎓 فيديوهات تعليمية وتقنية مختارة", q:"رشح لي أفضل القنوات والمقاطع التعليمية المتخصصة في مجالي"},
      {t:"🌐 استكشاف المقاطع الرائجة على يوتيوب", url:"https://youtube.com"}
    ]},
    {id:"sport", bg:"#dcfce7", bd:"#4ade80", cl:"#166534", name:"⚽ الرياضة والمباريات", chips:[
      {t:"📅 مواعيد مباريات اليوم والقنوات الناقلة", q:"اعطني جدول مواعيد أهم مباريات كرة القدم اليوم بتوقيت بغداد"},
      {t:"🏆 أخبار المنتخب العراقي والدوريات", q:"ما هي أبرز الأخبار الرياضية ونتائج المباريات اليوم؟"},
      {t:"🌐 فتح منصة النتائج المباشرة", url:"https://flashscore.com"}
    ]},
    {id:"edu", bg:"#dbeafe", bd:"#60a5fa", cl:"#1e40af", name:"🎓 الأساتذة والتعليم", isEdu:true, chips:[
      {t:"📑 تلخيص شامل من البداية إلى النهاية", q:"اكتب تلخيصاً شاملاً ومنظماً من البداية إلى النهاية لهذه المادة والصف الدراسي مع أهم النقاط:"},
      {t:"📤 تجهيز محاضرة جاهزة للرفع والنشر", q:"جهز لي محاضرة أكاديمية متكاملة ومنسقة جاهزة للرفع والطباعة حول موضوع:"},
      {t:"📝 أسئلة شاملة مع الحلول النموذجية", q:"ضع لي مجموعة أسئلة شاملة من أول المنهج إلى آخره مع الأجوبة النموذجية لهذه المادة:"}
    ]},
    {id:"law", bg:"#fef3c7", bd:"#fbbf24", cl:"#92400e", name:"⚖️ المحاكم والمحاماة", chips:[
      {t:"📑 صياغة لائحة دعوى أو عقد قانوني", q:"ساعدني في صياغة عقد أو مذكرة قانونية وفق القانون العراقي"},
      {t:"🏛️ استشارة قانونية وإجراءات المحاكم", q:"ما هي الإجراءات القانونية المتبعة لتوثيق العقود والحقوق؟"}
    ]},
    {id:"med", bg:"#ccfbf1", bd:"#2dd4bf", cl:"#115e59", name:"🩺 الطبابة والصحة", chips:[
      {t:"🏥 المراكز الطبية والأطباء المتخصصون", q:"ما هي أبرز المراكز الطبية التخصصية في مدينتي؟"},
      {t:"📋 تنظيم مواعيد عيادة واستشارات", q:"صمم لي نظام إدارة مواعيد ذكي لعيادة طبية"}
    ]},
    {id:"taxi", name:"🚕 التاكسي والنقل", chips:[
      {t:"🚖 طلب رحلة عبر كريم (Careem العراق)", url:"https://careem.com"},
      {t:"🚕 طلب رحلة اقتصادية عبر بلي (Baly)", url:"https://baly.iq"},
      {t:"🚗 التفاوض على الأجرة عبر إندرايف (inDrive)", url:"https://indrive.com"},
      {t:"🗺️ حساب تكلفة وأقصر طريق في مدينتي", q:"احسب لي المسافة التقريبية وأفضل مسار للوصول داخل مدينتي:"}
    ]},
    {id:"food", name:"🍔 المطاعم والطلبات", chips:[
      {t:"🍔 اطلب الآن من طلباتي (Talabatey)", url:"https://talabatey.com"},
      {t:"🛵 توصيل سريع من توترز (Toters)", url:"https://totersapp.com"},
      {t:"⚡ طلبات ع السريع (Al-Saree3)", url:"https://alsaree3.com"},
      {t:"🍽️ ترشيح أفضل مطاعم البصرة وبغداد", q:"رشح لي أفضل المطاعم المميزة وأشهر الوجبات في مدينتي حالياً"}
    ]},
    {id:"shop", bg:"#fce7f3", bd:"#f472b6", cl:"#9d174d", name:"🛒 المشتريات والتسوق", chips:[
      {t:"🏷️ مقارنة أسعار المنتجات والأجهزة", q:"كيف أختار أفضل مواصفات جهاز أو منتج بأفضل سعر؟"},
      {t:"📦 التسوق الذكي وطلبات المتاجر", q:"رشح لي أفضل طرق الشراء الآمن عبر الإنترنت"}
    ]},
    {id:"media", name:"📢 الإعلام والإعلانات", chips:[
      {t:"🎯 استهداف مشاهير وصفحات العراق بإعلان", q:"صمم لي حملة إعلانية موجهة لاستهداف المؤثرين والصفحات المليونية في العراق على إنستغرام وتيك توك لمنتج:"},
      {t:"📣 صياغة إعلان ترويجي عراقي جذاب", q:"اكتب لي نص إعلان تسويقي باللهجة العراقية المحببة يجذب الزبائن فوراً لـ:"},
      {t:"📊 خطة نشر وتوجيه إعلاني حسب المحافظة", q:"اعطني خطة استهداف إعلاني ممول لمحافظة البصرة وبغداد مع تحديد الفئة العمرية وأوقات الذروة"}
    ]},
    {id:"eng", bg:"#e0f2fe", bd:"#38bdf8", cl:"#075985", name:"⚙️ الهندسة والطاقة", chips:[
      {t:"🔋 حسابات الطاقة الشمسية والبطاريات", q:"احسب لي منظومة طاقة شمسية وبطاريات لمنزل بقدرة 30 أمبير"},
      {t:"🏗️ استشارات البناء والمواد العازلة", q:"ما هي أفضل المواد العازلة للحرارة في البصرة؟"}
    ]},
    {id:"sec", bg:"#e2e8f0", bd:"#64748b", cl:"#1e293b", name:"🛡️ الأمن السيبراني", chips:[
      {t:"🔐 فحص التشفير وحماية البيانات", q:"ما هي أحدث معايير تشفير البيانات وحماية التطبيقات؟"},
      {t:"🕵️ كشف الثغرات وتأمين الشبكات", q:"اعطني قائمة فحص أمني شاملة لتأمين خادم أو تطبيق"}
    ]}
  ],
  state: {
    sector: "gen",
    city: "البصرة",
    points: Number(localStorage.getItem("nawa_pts") || 0),
    history: JSON.parse(localStorage.getItem("nawa_hist") || "[]")
  },
  sign(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "J32-" + (h >>> 0).toString(16).toUpperCase();
  }
};

NawaCore.vault = {
  profile: JSON.parse(localStorage.getItem("nawa_prof") || '{"name":"","email":""}'),
  notes: JSON.parse(localStorage.getItem("nawa_notes") || "[]"),
  media: JSON.parse(localStorage.getItem("nawa_media") || "[]"),
  saveProfile(name, email) {
    this.profile = { name, email };
    localStorage.setItem("nawa_prof", JSON.stringify(this.profile));
  },
  addNote(text) {
    if (!text.trim()) return;
    this.notes.unshift({ text, date: new Date().toLocaleDateString("ar-IQ") });
    localStorage.setItem("nawa_notes", JSON.stringify(this.notes));
  },
  addMedia(type, name) {
    this.media.unshift({ type, name, date: new Date().toLocaleTimeString("ar-IQ") });
    localStorage.setItem("nawa_media", JSON.stringify(this.media));
  },
  getMemoryContext() {
    let ctx = "";
    if (this.profile.name) ctx += `اسم المستخدم: ${this.profile.name}. `;
    if (this.notes.length) ctx += `مذكراته المحفوظة: ${this.notes.slice(0,3).map(n=>n.text).join(" | ")}. `;
    return ctx;
  }
};


NawaCore.ota = {
  version: "2026.1.0",
  feedUrl: "https://githubusercontent.com",
  loadCached() {
    const extra = JSON.parse(localStorage.getItem("nawa_ota_secs") || "[]");
    extra.forEach(s => { if (!NawaCore.sectors.find(x => x.id === s.id)) NawaCore.sectors.push(s); });
  },
  async sync(manual = false) {
    try {
      const res = await fetch(this.feedUrl + "?t=" + Date.now());
      if (!res.ok) throw new Error("offline");
      const data = await res.json();
      let added = 0;
      (data.sectors || []).forEach(s => {
        if (!NawaCore.sectors.find(x => x.id === s.id)) {
          NawaCore.sectors.push(s);
          added++;
        }
      });
      localStorage.setItem("nawa_ota_secs", JSON.stringify(NawaCore.sectors.filter(x => x.isOta)));
      if (added > 0 && typeof rebuildCurtain === "function") rebuildCurtain();
      if (manual) alert(added > 0 ? `✨ تم استقطاب ${added} ميزة حديثة بنجاح!` : "✅ نواتك محدثة بأحدث المزايا المتوفرة.");
    } catch (e) {
      if (manual) alert("📡 تم تفعيل الاستقصاء الذكي؛ سيتم جلب أي ميزة جديدة فور توفرها على السحابة.");
    }
  }
};
NawaCore.ota.loadCached();
