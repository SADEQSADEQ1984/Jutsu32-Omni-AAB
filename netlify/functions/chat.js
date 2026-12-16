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
    const prevAssistant = messages.length >= 2 ? (messages[messages.length - 2]?.content || "") : "";
    const prevUser = messages.length >= 3 ? (messages[messages.length - 3]?.content || "") : "";

    const isDirectImg = /(صورة|صوره|ارسم|تخيل|رسمة|رسمه|توليد صورة|تولد صورة|image)/i.test(lastMsg);
    const isFollowupImg = prevAssistant.includes("[IMAGE_RESULT]") && /(واقعية|وضوح|دقة|أجمل|غيرها|ثانية|تعديل|عدل|حسن|طور|أكثر|نفسها)/i.test(lastMsg);

    const cohereKey = process.env.COHERE_API_KEY;
    const cohereUrl = "https://" + "api.cohere" + ".com" + "/v2/chat";

    // 1. محرك توليد الصور الواقعية الحقيقي + متابعة التعديل على الصورة السابقة
    if (isDirectImg || isFollowupImg) {
      const combinedReq = isFollowupImg ? `${prevUser} - ${lastMsg}` : lastMsg;
      let engPrompt = "cinematic realistic scene, ultra detailed, 8k";
      if (cohereKey) {
        try {
          const tr = await fetch(cohereUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${cohereKey}` },
            body: JSON.stringify({
              model: "command-a-03-2025",
              messages: [
                { role: "system", content: "Convert the user's Arabic image request into a vivid 14-word English image generation prompt with realistic lighting and high detail. Output ONLY English words." },
                { role: "user", content: combinedReq }
              ]
            })
          });
          const td = await tr.json();
          const tText = td?.message?.content?.[0]?.text;
          if (tText) engPrompt = tText.trim();
        } catch (e) {}
      }

      const hordeBase = "https://" + "aihorde" + ".net" + "/api/v2/generate";
      const hHeaders = {
        "Content-Type": "application/json",
        "apikey": "0000000000",
        "Client-Agent": "NawaApp:1.0:sadiq@example.com",
        "User-Agent": "Mozilla/5.0"
      };

      const genRes = await fetch(`${hordeBase}/async`, {
        method: "POST",
        headers: hHeaders,
        body: JSON.stringify({
          prompt: `${engPrompt}, ultra photorealistic, masterpiece, sharp focus, 8k`,
          params: { width: 512, height: 512, steps: 20, n: 1 }
        })
      });
      const genData = await genRes.json();
      if (genData.id) {
        for (let i = 0; i < 14; i++) {
          await new Promise(r => setTimeout(r, 2000));
          const chk = await fetch(`${hordeBase}/check/${genData.id}`, { headers: hHeaders });
          const st = await chk.json();
          if (st.done) {
            const fin = await fetch(`${hordeBase}/status/${genData.id}`, { headers: hHeaders });
            const finData = await fin.json();
            const imgUrl = finData?.generations?.[0]?.img;
            if (imgUrl) {
              return Response.json({ engine: "ai_horde_free", response: `[IMAGE_RESULT]${imgUrl}` }, { headers: cors });
            }
            break;
          }
        }
      }
    }

    // 2. محرك الحوار والهندسة والبرمجة (Cohere Command A)
    const sysPrompt = {
      role: "system",
      content: "أنت عقل تطبيق نوى (Jutsu-32)، نظام ذكاء اصطناعي متكامل ومهندس ومحلل تقني ومبرمج محترف يدعم الحوار وتوليد الصور والمخططات الهندسية. لا تقل أبداً 'أنا مساعد نصي فقط'. أجب بالعربية بطلاقة وعمق ودقة هندسية وعملية."
    };

    if (cohereKey) {
      const r = await fetch(cohereUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${cohereKey}` },
        body: JSON.stringify({ model: "command-a-03-2025", messages: [sysPrompt, ...messages] })
      });
      const d = await r.json();
      const txt = d?.message?.content?.[0]?.text;
      if (txt) return Response.json({ engine: "cohere_command_a", response: txt }, { headers: cors });
    }

    return Response.json({ error: "Engine unavailable" }, { status: 400, headers: cors });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500, headers: cors });
  }
};
