export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const body = await request.json();
        const messages = Array.isArray(body.messages) ? body.messages : [];
        if (!messages.length) {
          return Response.json({ error: "একটি প্রশ্ন লিখুন।" }, { status: 400 });
        }

        // Keep only recent, valid messages and cap input size.
        const safeMessages = messages.slice(-12).map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: String(m.content || "").slice(0, 4000)
        }));

        const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
          messages: [
            {
              role: "system",
              content: "তুমি AURA-AI, একজন সহায়ক, ভদ্র ও নির্ভুল AI সহকারী। ব্যবহারকারী যে ভাষায় লিখবে সেই ভাষায় উত্তর দাও; বাংলা লিখলে সহজ, স্বাভাবিক বাংলায় উত্তর দাও। চিকিৎসা, আইন বা অর্থের মতো গুরুত্বপূর্ণ বিষয়ে নিশ্চিত না হলে তা স্পষ্ট করো এবং প্রয়োজনে বিশেষজ্ঞের পরামর্শ নিতে বলো।"
            },
            ...safeMessages
          ],
          max_tokens: 900
        });

        return Response.json({ reply: result.response || "দুঃখিত, এখন উত্তর তৈরি করা যাচ্ছে না।" });
      } catch (error) {
        return Response.json(
          { error: "AI সেবায় সমস্যা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।" },
          { status: 502 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
