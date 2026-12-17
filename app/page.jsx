
const features = [
  ["Text to Video", "Turn ideas into cinematic videos."],
  ["Image to Video", "Bring still images to life."],
  ["AI Director", "Plan scenes and camera shots."],
  ["Character Consistency", "Keep characters consistent across scenes."],
  ["Voice & Lip Sync", "Add synchronized dialogue and narration."],
  ["Video Editing", "Prepare and export cinematic videos."]
];

export default function Home() {
  return (
    <main className="page">
      <nav className="nav">
        <a className="brand" href="/">◉ DEMONYXA</a>
        <span>AI STUDIO</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">NEXT-GENERATION CREATIVE ENGINE</p>
        <div className="sigil">
          <div className="triangle">◉</div>
        </div>
        <h1>MAKE YOUR<br /><em>IMAGINATION</em> CINEMATIC.</h1>
        <p className="intro">
          A creative studio for cinematic AI video,
          visual storytelling and next-generation media.
        </p>
        <a className="cta" href="#features">EXPLORE THE STUDIO ↗</a>
        <p className="status">EARLY ACCESS · UNDER DEVELOPMENT</p>
      </section>

      <section className="features" id="features">
        <h2>One studio. <em>Many possibilities.</em></h2>
        <div className="grid">
          {features.map(([title, desc], i) => (
            <article className="feature" key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <small>COMING IN DEVELOPMENT</small>
            </article>
          ))}
        </div>
      </section>

      <footer>◉ DEMONYXA AI STUDIO · POWERED BY OPEN MODEL RESEARCH</footer>
    </main>
  );
}
