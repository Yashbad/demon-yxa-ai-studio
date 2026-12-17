
"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Cinematic");
  const [duration, setDuration] = useState("5 seconds");
  const [status, setStatus] = useState("");

  function generateVideo() {
    if (!prompt.trim()) {
      setStatus("Please enter your video idea first.");
      return;
    }
    setStatus("Your video prompt is ready. AI engine integration is the next step.");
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
          placeholder="Example: A royal man walking through a cinematic city at night..."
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
          <option>5 seconds</option>
          <option>10 seconds</option>
        </select>

        <button
          onClick={generateVideo}
          style={{
            width: "100%",
            padding: "18px",
            marginTop: "28px",
            background: "#d8b77b",
            color: "#111",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            fontSize: "16px"
          }}
        >
          CREATE VIDEO →
        </button>

        {status && (
          <p style={{ marginTop: "20px", color: "#d8b77b" }}>
            {status}
          </p>
        )}
      </section>

      <footer>DEMONYXA AI STUDIO</footer>
    </main>
  );
}
