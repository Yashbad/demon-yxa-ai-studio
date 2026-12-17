
export const runtime = "nodejs";

const API_BASE = "https://apihub.agnes-ai.com";

export async function POST(request) {
  try {
    const key = process.env.AGNES_API_KEY;

    if (!key) {
      return Response.json(
        { error: "AGNES_API_KEY is missing in Vercel." },
        { status: 500 }
      );
    }

    const body = await request.json();

    if (body.action === "generate") {
      const prompt = String(body.prompt || "").trim();

      if (!prompt) {
        return Response.json(
          { error: "Please enter a prompt." },
          { status: 400 }
        );
      }

      const response = await fetch(`${API_BASE}/v1/videos`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "agnes-video-2.5-flash",
          prompt,
          mode: "text",
          seconds: String(body.seconds === "10" ? 10 : 5),
          size: "720P",
          aspect_ratio: "9:16",
          n: 1
        }),
        cache: "no-store"
      });

      const data = await response.json();

      if (!response.ok) {
        return Response.json(
          { error: data.message || data.error?.message || "Video service error." },
          { status: response.status }
        );
      }

      return Response.json(data);
    }

    return Response.json(
      { error: "Unknown action." },
      { status: 400 }
    );

  } catch (error) {
    return Response.json(
      { error: "Video request failed. Please try again." },
      { status: 500 }
    );
  }
}
