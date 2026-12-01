
export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) {
      return Response.json(
        { error: "AI Binding is not connected." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = body.message;

    if (typeof message !== "string" || !message.trim()) {
      return Response.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    if (message.length > 4000) {
      return Response.json(
        { error: "Message is too long." },
        { status: 400 }
      );
    }

    const result = await env.AI.run(
      "@cf/google/gemma-4-26b-a4b-it",
      {
        messages: [
          {
            role: "system",
            content: "You are a helpful multilingual AI assistant. Reply in the same language as the user. Support as many languages as possible. Give clear, accurate and friendly answers. Never invent website URLs."
          },
          {
            role: "user",
            content: message.trim()
          }
        ]
      }
    );

    return Response.json({
      reply: result.response || "Sorry, no answer received."
    }
  } catch (error) {
    return Response.json(
      {
        error: error.message || String(error),
        details: error.stack || "No details available"
      },
      { status: 500 }
    );
  }
