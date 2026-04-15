"use client";
import Link from "next/link";

const services = [
  { icon: "🏋️", title: "Gymming", tag: "Most Popular", tagColor: "#000", tagBg: "#caff00",
    desc: "State-of-the-art gym equipment with certified fitness coaches. Whether you want to lose weight, build muscle, or maintain fitness — we have the perfect program for you.",
    features: ["World-class equipment","Certified coaches","Personalized workout plans","Progress tracking"] },
  { icon: "🧘", title: "Yoga & Meditation", tag: "Mind & Body", tagColor: "#fff", tagBg: "#333",
    desc: "Find balance, flexibility, and inner peace with our expert-led yoga classes. Suitable for beginners and advanced practitioners alike.",
    features: ["Beginner to advanced","Stress relief","Flexibility training","Breathing techniques"] },
  { icon: "💃", title: "Zumba", tag: "High Energy", tagColor: "#000", tagBg: "#caff00",
    desc: "Burn up to 800 calories per session while dancing! Our Zumba classes are high-energy, fun, and incredibly effective for weight loss.",
    features: ["800 cal/session","Fun atmosphere","All fitness levels","Energetic music"] },
  { icon: "⚡", title: "CrossFit", tag: "Intense", tagColor: "#fff", tagBg: "#111",
    desc: "Functional movements at high intensity. Build explosive strength, endurance, and agility with our CrossFit training sessions.",
    features: ["Functional movements","Team atmosphere","Measurable progress","Expert coaching"] },
  { icon: "🤸", title: "Aerobics", tag: "Cardio", tagColor: "#fff", tagBg: "#555",
    desc: "Dynamic cardio workouts that get your heart pumping and your body burning fat efficiently. Great for heart health and stamina.",
    features: ["Improved stamina","Heart health","Fat burning","Fun group sessions"] },
  { icon: "💪", title: "Personal Training", tag: "1-on-1", tagColor: "#000", tagBg: "#caff00",
    desc: "Get undivided attention from a certified personal trainer. Completely customized to your body type, goals, and schedule.",
    features: ["Dedicated trainer","Custom program","Flexible timing","Fastest results"] },
  { icon: "🥗", title: "Diet Counseling", tag: "Nutrition", tagColor: "#fff", tagBg: "#333",
    desc: "Personalized meal plans and nutrition guidance from certified diet experts. Complement your workout with the right fuel.",
    features: ["Personalized meal plans","Macro guidance","Weight management","Regular check-ins"] },
  { icon: "⚖️", title: "Weight Management", tag: "Specialized", tagColor: "#fff", tagBg: "#111",
    desc: "Scientifically designed programs for both weight loss and healthy weight gain — tailored to your specific goals and body type.",
    features: ["Weight loss programs","Muscle gain programs","Body composition tracking","Diet + training combo"] },
];

export default function Services() {
  return (
    <>
      {/* Hero — light */}
      <section style={{ paddingTop: 120, paddingBottom: 72, background: "#f5f5f0", borderBottom: "1px solid #ebebeb" }}>
        <div className="container">
          <div className="eyebrow">Complete Fitness Solutions</div>
          <h1 style={{ fontSize: "clamp(56px, 8vw, 96px)", color: "#111", lineHeight: 0.95 }}>OUR<br />SERVICES</h1>
          <div style={{ width: 56, height: 3, background: "#caff00", margin: "16px 0 20px" }} />
          <p style={{ color: "#666", fontSize: 16, maxWidth: 520, lineHeight: 1.7 }}>
            8 specialized programs designed to transform your body and mind. Men, women, and kids — everyone welcome.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 20 }}>
            {services.map((s, i) => (
              <div key={i} className="service-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <span style={{ fontSize: 40 }}>{s.icon}</span>
                  <span style={{ background: s.tagBg, color: s.tagColor, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 12px" }}>{s.tag}</span>
                </div>
                <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 30, color: "#111", marginBottom: 12, letterSpacing: "0.03em" }}>{s.title}</h3>
                <p style={{ color: "#666", fontSize: 14, lineHeight: 1.75, marginBottom: 20 }}>{s.desc}</p>
                <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                  {s.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, color: "#444", fontSize: 13, fontWeight: 500 }}>
                      <span style={{ color: "#111", fontWeight: 700, fontSize: 12 }}>✓</span> {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#caff00", padding: "72px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 64, color: "#000", marginBottom: 16 }}>READY TO START?</h2>
        <p style={{ color: "rgba(0,0,0,0.6)", fontSize: 16, fontWeight: 500, marginBottom: 32 }}>First class is FREE. Walk in any day, 6AM–9PM.</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="https://wa.me/919054551360" target="_blank" rel="noopener noreferrer" className="btn-black">WhatsApp Us →</a>
          <Link href="/membership" className="btn-black" style={{ background: "transparent", borderColor: "#000" }}>View Plans</Link>
        </div>
      </section>
    </>
  );
}
