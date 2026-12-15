export default async (req) => {
  const cors = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });

  try {
    const body = await req.json();
    const messages = Array.isArray(body.messages) && body.messages.length
      ? body.messages
      : [{ role: "user", content: body.prompt || "مرحبا" }];

    const lastMsg = messages[messages.length - 1]?.content || "";

    // 1. محرك توليد الصور المباشر عند الطلب
    if (/(صورة|ارسم|تخيل|رسمة|توليد صورة|image)/i.test(lastMsg)) {
      const cleanPrompt = lastMsg.replace(/(قم بـ|قم ب|توليد|خرج لي|ارسم|صمم|صورة|عن|لـ)/g, " ").trim() || "futuristic engineering design";
      const imgHost = "https://" + "image.pollinations" + ".ai" + "/prompt/";
      const imgUrl = `${imgHost}${encodeURIComponent(cleanPrompt)}?width=768&height=768&nologo=true&seed=${Date.now()}`;
      return Response.json({ engine: "nawa_vision", response: `[IMAGE_RESULT]${imgUrl}` }, { headers: cors });
    }

    const sysPrompt = {
      role: "system",
      content: "أنت عقل تطبيق نوى (Jutsu-32)، مهندس ومحلل تقني ومبرمج محترف. أجب بالعربية بطلاقة وعمق ودقة هندسية وعملية، واكتب الأكواد نظيفة وكاملة عند الطلب."
    };
    const fullMessages = [sysPrompt, ...messages];

    // 2. المحرك الأول: Groq (الأسرع عالمياً - يرد بجزء من الثانية)
    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      try {
        const groqUrl = "https://" + "api.groq" + ".com" + "/openai/v1/chat/completions";
        const r = await fetch(groqUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${groqKey}` },
          body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: fullMessages, temperature: 0.6 })
        });
        if (r.ok) {
          const d = await r.json();
          const txt = d?.choices?.[0]?.message?.content;
          if (txt) return Response.json({ engine: "groq_lightning", response: txt }, { headers: cors });
        }
      } catch (e) {}
    }

    // 3. المحرك الثاني: Google Gemini 2.5 Flash (عمق التحليل والهندسة)
    const gemKey = process.env.GEMINI_API_KEY;
    if (gemKey) {
      try {
        const gemHost = "https://" + "generativelanguage.googleapis" + ".com";
        const gemPath = "/v1beta/models/gemini-2.5-flash:generateContent?key=" + gemKey;
        const gemContents = messages.map(m => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }]
        }));
        const r = await fetch(gemHost + gemPath, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sysPrompt.content }] },
            contents: gemContents
          })
        });
        if (r.ok) {
          const d = await r.json();
          const txt = d?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (txt) return Response.json({ engine: "gemini_2_5_flash", response: txt }, { headers: cors });
        }
      } catch (e) {}
    }

    return Response.json({ error: "يرجى إضافة GROQ_API_KEY أو GEMINI_API_KEY في إعدادات Netlify Environment Variables." }, { status: 400, headers: cors });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500, headers: cors });
  }
};
