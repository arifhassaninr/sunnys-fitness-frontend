"use client";

const trainers = [
  { name: "Sunny Kumar", role: "Head Coach & Founder", spec: "Bodybuilding & Strength", exp: "8+ Years", icon: "💪",
    bio: "Certified fitness professional with expertise in strength training, body transformation, and sports nutrition. Founded Sunny's Fitness with a vision to bring world-class fitness to Dhanbad." },
  { name: "Priya Singh", role: "Yoga Instructor", spec: "Hatha & Vinyasa Yoga", exp: "5+ Years", icon: "🧘",
    bio: "Certified yoga instructor trained in Rishikesh. Specializes in stress relief, flexibility, and mindfulness practices for all age groups." },
  { name: "Raj Verma", role: "CrossFit Coach", spec: "CrossFit & Functional Training", exp: "6+ Years", icon: "⚡",
    bio: "CrossFit Level 2 certified trainer. Expert in functional movements, Olympic lifting, and high-intensity interval training." },
  { name: "Neha Kumari", role: "Zumba Instructor", spec: "Zumba & Aerobics", exp: "4+ Years", icon: "💃",
    bio: "Licensed Zumba instructor who has helped hundreds of members lose weight while having an absolute blast. Makes every class unforgettable." },
  { name: "Dr. Amit Roy", role: "Diet & Nutrition", spec: "Clinical Nutrition", exp: "7+ Years", icon: "🥗",
    bio: "Certified clinical nutritionist and diet counselor. Creates personalized meal plans based on body type, health goals, and lifestyle requirements." },
  { name: "Vikas Sharma", role: "Personal Trainer", spec: "Weight Loss & Muscle Gain", exp: "5+ Years", icon: "🏋️",
    bio: "Specialist in body transformation. Has helped 200+ clients achieve their target body weight. Expert in customized workout programming." },
];

export default function Trainers() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 120, paddingBottom: 72, background: "#f5f5f0", borderBottom: "1px solid #ebebeb" }}>
        <div className="container">
          <div className="eyebrow">Expert Team</div>
          <h1 style={{ fontSize: "clamp(56px, 8vw, 96px)", color: "#111", lineHeight: 0.95 }}>MEET YOUR<br />TRAINERS</h1>
          <div style={{ width: 56, height: 3, background: "#caff00", margin: "16px 0 20px" }} />
          <p style={{ color: "#666", maxWidth: 480, fontSize: 16, lineHeight: 1.7 }}>
            Certified professionals dedicated to helping you achieve your fitness goals safely and effectively.
          </p>
        </div>
      </section>

      {/* Trainers grid */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 20 }}>
            {trainers.map((t, i) => (
              <div key={i} className="trainer-card">
                <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 20 }}>
                  <div style={{ width: 72, height: 72, background: "#f5f5f0", border: "1px solid #ebebeb", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, flexShrink: 0 }}>
                    {t.icon}
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: "#111", marginBottom: 4, letterSpacing: "0.03em" }}>{t.name}</h3>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#666", marginBottom: 2 }}>{t.role}</div>
                    <div style={{ fontSize: 12, color: "#aaa" }}>{t.exp} Experience</div>
                  </div>
                </div>
                <div style={{ background: "#f8f8f6", border: "1px solid #ebebeb", padding: "8px 14px", marginBottom: 16, display: "inline-block" }}>
                  <span style={{ color: "#999", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>Specialization: </span>
                  <span style={{ color: "#333", fontSize: 11, fontWeight: 700 }}>{t.spec}</span>
                </div>
                <p style={{ color: "#666", fontSize: 13, lineHeight: 1.75 }}>{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#caff00", padding: "72px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 64, color: "#000", marginBottom: 16 }}>TRAIN WITH THE BEST</h2>
        <p style={{ color: "rgba(0,0,0,0.6)", fontSize: 16, fontWeight: 500, marginBottom: 32 }}>Get matched with the right trainer for your goals.</p>
        <a href="https://wa.me/919054551360" target="_blank" rel="noopener noreferrer" className="btn-black">Book a Session →</a>
      </section>
    </>
  );
}
