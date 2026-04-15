"use client";

const photos = [
  { label: "Main Gym Floor", emoji: "🏋️", tall: true, desc: "Premium equipment, spacious layout" },
  { label: "Cardio Zone", emoji: "🏃", tall: false, desc: "Treadmills, cycles, ellipticals" },
  { label: "Yoga Studio", emoji: "🧘", tall: false, desc: "Calm, dedicated yoga space" },
  { label: "Zumba Class", emoji: "💃", tall: false, desc: "High energy group sessions" },
  { label: "CrossFit Area", emoji: "⚡", tall: true, desc: "Functional training zone" },
  { label: "Steam Room", emoji: "♨️", tall: false, desc: "Post-workout relaxation" },
  { label: "Locker Room", emoji: "🔒", tall: false, desc: "Clean, secure lockers" },
  { label: "Weight Section", emoji: "💪", tall: false, desc: "Free weights & machines" },
];

export default function Gallery() {
  return (
    <>
      <section style={{ paddingTop: 140, paddingBottom: 80, background: "#0a0a0a", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)", backgroundSize: "48px 48px", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="eyebrow">Inside Sunny&apos;s Fitness</div>
          <h1 style={{ fontSize: "clamp(56px,8vw,96px)", color: "#fff", lineHeight: 0.95 }}>
            OUR<br /><span style={{ color: "#caff00" }}>GALLERY</span>
          </h1>
          <p style={{ color: "#888", marginTop: 20, maxWidth: 480, lineHeight: 1.75 }}>
            Take a peek inside Dhanbad&apos;s most modern fitness center.
          </p>
          <a href="https://www.instagram.com/sunnysfitnessdhanbad/" target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#caff00", fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", textDecoration: "none", marginTop: 20 }}>
            📸 @sunnysfitnessdhanbad — 2,042 Followers →
          </a>
        </div>
      </section>

      <section className="section" style={{ background: "#f5f5f0" }}>
        <div className="container">
          <div style={{ columns: "3 260px", gap: 12 }}>
            {photos.map((p, i) => (
              <div key={i} style={{ breakInside: "avoid", marginBottom: 12 }}>
                <div style={{ height: p.tall ? 300 : 200, background: "#fff", border: "1.5px solid #ebebeb", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, transition: "all 0.3s ease", cursor: "default" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#111"; el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#ebebeb"; el.style.boxShadow = "none"; }}>
                  <span style={{ fontSize: 52 }}>{p.emoji}</span>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: "#111", letterSpacing: "0.04em" }}>{p.label}</div>
                  <div style={{ fontSize: 12, color: "#999", fontWeight: 500 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <p style={{ color: "#999", marginBottom: 20, fontSize: 14, fontWeight: 500 }}>📸 Real photos coming soon! Follow us on Instagram for daily updates.</p>
            <a href="https://www.instagram.com/sunnysfitnessdhanbad/" target="_blank" rel="noopener noreferrer" className="btn-black">Follow on Instagram</a>
          </div>
        </div>
      </section>
    </>
  );
}
