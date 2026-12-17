
"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Cinematic");
  const [duration, setDuration] = useState("5");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  async function generateVideo() {
    if (!prompt.trim()) {
      setStatus("Please enter your video idea first.");
      return;
    }

    setLoading(true);
    setVideoUrl("");
    setStatus("Submitting your video request...");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          prompt: `${prompt}. Visual style: ${style}.`,
          seconds: duration
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Video request failed.");
      }

      const url =
        data.url ||
        data.video_url ||
        data.data?.url ||
        data.data?.video_url;

      if (url) {
        setVideoUrl(url);
        setStatus("Video is ready!");
      } else {
        setStatus(
          "Request submitted. Provider response: " +
          JSON.stringify(data)
        );
      }
    } catch (error) {
      setStatus(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <nav className="nav">
        <a className="brand" href="/">◉ DEMONYXA</a>
        <span>AI STUDIO</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">AI VIDEO CREATION STUDIO</p>
        <h1>CREATE YOUR <em>VISION.</em></h1>
        <p className="intro">
          Turn your imagination into cinematic videos.
        </p>
      </section>

      <section className="features">
        <h2>Text to <em>Video</em></h2>

        <label htmlFor="prompt">Describe your video</label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your video..."
          rows={6}
          style={{
            width: "100%",
            padding: "18px",
            marginTop: "12px",
            background: "#17151d",
            color: "white",
            border: "1px solid #b99a68",
            borderRadius: "8px",
            fontSize: "16px"
          }}
        />

        <p style={{ marginTop: "24px" }}>Video Style</p>
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "10px",
            background: "#17151d",
            color: "white",
            border: "1px solid #b99a68",
            borderRadius: "8px"
          }}
        >
          <option>Cinematic</option>
          <option>Realistic</option>
          <option>Anime</option>
          <option>Fantasy</option>
          <option>Royal Luxury</option>
        </select>

        <p style={{ marginTop: "24px" }}>Duration</p>
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "10px",
            background: "#17151d",
            color: "white",
            border: "1px solid #b99a68",
            borderRadius: "8px"
          }}
        >
          <option value="5">5 seconds</option>
          <option value="10">10 seconds</option>
        </select>

        <button
          onClick={generateVideo}
          disabled={loading}
          style={{
            width: "100%",
            padding: "18px",
            marginTop: "28px",
            background: "#d8b77b",
            color: "#111",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            fontSize: "16px",
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? "PLEASE WAIT..." : "CREATE VIDEO →"}
        </button>

        {status && (
          <p style={{ marginTop: "20px", color: "#d8b77b" }}>
            {status}
          </p>
        )}

        {videoUrl && (
          <div style={{ marginTop: "24px" }}>
            <video
              src={videoUrl}
              controls
              playsInline
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <a
              href={videoUrl}
              target="_blank"
              rel="noreferrer"
              download
              style={{ display: "block", marginTop: "15px", color: "#d8b77b" }}
            >
              Download Video
            </a>
          </div>
        )}
      </section>

      <footer>DEMONYXA AI STUDIO</footer>
    </main>
  );
}
