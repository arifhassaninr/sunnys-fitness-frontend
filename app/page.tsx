"use client";
import Link from "next/link";

const stats = [
  { num: "500+", label: "Active Members" },
  { num: "4.6★", label: "Justdial Rating" },
  { num: "218+", label: "5-Star Reviews" },
  { num: "4+", label: "Years of Excellence" },
];

const services = [
  { icon: "🏋️", title: "Gymming", desc: "State-of-the-art equipment with certified fitness coaches. Personalized workout plans for every goal." },
  { icon: "🧘", title: "Yoga & Meditation", desc: "Expert-led classes for all levels. Build flexibility, reduce stress, find inner balance." },
  { icon: "💃", title: "Zumba", desc: "High-energy dance fitness classes. Burn up to 800 calories while having the time of your life." },
  { icon: "⚡", title: "CrossFit", desc: "Functional high-intensity training. Build explosive strength, speed, and endurance." },
  { icon: "🤸", title: "Aerobics", desc: "Dynamic cardio workouts that boost stamina, improve heart health, and burn fat." },
  { icon: "🥗", title: "Diet Counseling", desc: "Certified nutritionists create personalized meal plans tailored to your body and goals." },
];

const amenities = ["Free Wi-Fi", "Free Car Parking", "Steam Room", "Shower Facility", "Locker Room", "24/7 Music", "CCTV Security", "Certified Trainers"];

const marqueeItems = ["GYMMING", "YOGA", "ZUMBA", "CROSSFIT", "AEROBICS", "DIET COUNSELING", "PERSONAL TRAINING", "WEIGHT LOSS", "MUSCLE BUILDING"];

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", paddingTop: 68, position: "relative", overflow: "hidden" }}>
        {/* Grid bg */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)", backgroundSize: "48px 48px", pointerEvents: "none" }} />
        {/* Lime glow */}
        <div style={{ position: "absolute", top: "-10%", right: "-5%", width: 600, height: 600, background: "radial-gradient(circle, rgba(202,255,0,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />

        <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: 60, paddingBottom: 80 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 64, alignItems: "center" }}>
            <div>
              <div className="eyebrow">🏆 Dhanbad&apos;s #1 Rated Gym — 4.6★</div>
              <h1 style={{ fontSize: "clamp(72px, 9vw, 124px)", color: "#fff", marginBottom: 0, letterSpacing: "0.01em" }}>
                WHERE<br />CHAMPIONS<br /><span style={{ color: "#caff00", display: "inline-block" }}>BEGIN.</span>
              </h1>
              <p style={{ fontSize: 17, color: "#888", maxWidth: 500, margin: "28px 0 40px", lineHeight: 1.75, fontWeight: 400 }}>
                Saraidhela&apos;s premium fitness destination. Expert coaches, world-class equipment, and a community that pushes you every single day.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 48 }}>
                <a href="https://wa.me/919054551360?text=Hi!%20I%20want%20a%20free%20trial." className="btn-lime" target="_blank" rel="noopener noreferrer">
                  Start Free Trial →
                </a>
                <Link href="/membership" className="btn-ghost">View Plans</Link>
              </div>
              <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
                {[["⏰", "Mon–Sun  6AM–9PM"], ["📍", "Saraidhela, Dhanbad"], ["💰", "From ₹1,000/month"]].map(([icon, text], i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: "#555", fontSize: 13, fontWeight: 500 }}>
                    <span>{icon}</span><span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right panel — quick info card */}
            <div style={{ background: "#111", border: "1px solid #222", padding: "36px 32px" }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#fff", letterSpacing: "0.06em", marginBottom: 24 }}>QUICK INFO</div>
              {[
                { label: "Rating", value: "4.6 / 5.0", accent: true },
                { label: "Reviews", value: "218+ on Justdial" },
                { label: "Hours", value: "6 AM – 9 PM" },
                { label: "Gender", value: "Unisex (Men & Women)" },
                { label: "Starting at", value: "₹1,000 / month", accent: true },
                { label: "Location", value: "Saraidhela, Dhanbad" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #1e1e1e" }}>
                  <span style={{ color: "#555", fontSize: 13 }}>{item.label}</span>
                  <span style={{ color: item.accent ? "#caff00" : "#ccc", fontSize: 13, fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
              <a href="https://wa.me/919054551360" target="_blank" rel="noopener noreferrer" className="btn-lime" style={{ width: "100%", justifyContent: "center", marginTop: 24 }}>
                Book Free Visit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-wrap">
        <div className="marquee-inner">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} style={{ padding: "0 24px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: "0.14em", color: i % 3 === 0 ? "#caff00" : "#444", whiteSpace: "nowrap" }}>
              {item} /
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section style={{ background: "#fff", borderBottom: "1px solid #ebebeb" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 58, color: "#111", lineHeight: 1, letterSpacing: "0.01em" }}>{s.num}</div>
                <div style={{ color: "#999", fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 8 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section gray-band">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 20 }}>
            <div>
              <div className="eyebrow">What We Offer</div>
              <h2 style={{ fontSize: "clamp(44px, 5vw, 68px)", color: "#111" }}>OUR SERVICES</h2>
              <div style={{ width: 56, height: 3, background: "#caff00", marginTop: 14 }} />
            </div>
            <Link href="/services" className="btn-black">All Services →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
            {services.map((s, i) => (
              <div key={i} className="service-card">
                <div style={{ fontSize: 40, marginBottom: 20 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "#111", marginBottom: 12, letterSpacing: "0.03em" }}>{s.title}</h3>
                <p style={{ color: "#666", fontSize: 14, lineHeight: 1.75 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AMENITIES ── */}
      <section className="section dark-band">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div className="eyebrow">Premium Facilities</div>
              <h2 style={{ fontSize: "clamp(44px, 5vw, 68px)", color: "#fff" }}>WORLD-CLASS<br />AMENITIES</h2>
              <div style={{ width: 56, height: 3, background: "#caff00", margin: "16px 0 28px" }} />
              <p style={{ color: "#777", lineHeight: 1.8, fontSize: 15, marginBottom: 36 }}>
                Everything you need for a complete fitness experience — from premium equipment to post-workout recovery facilities.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="https://wa.me/919054551360" target="_blank" rel="noopener noreferrer" className="btn-lime">Book Free Visit</a>
                <Link href="/membership" className="btn-ghost">View Plans</Link>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {amenities.map((a, i) => (
                <div key={i} className="amenity-pill">
                  <span style={{ color: "#caff00", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FREE TOOLS ── */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="eyebrow">100% Free</div>
            <h2 style={{ fontSize: "clamp(44px, 5vw, 68px)", color: "#111" }}>FITNESS TOOLS</h2>
            <div style={{ width: 56, height: 3, background: "#caff00", margin: "14px auto 0" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 900, margin: "0 auto" }}>
            {[
              { href: "/tools/bmi", emoji: "⚖️", title: "BMI Calculator", desc: "Find your Body Mass Index instantly and understand your ideal weight range with expert guidance." },
              { href: "/tools/calories", emoji: "🥗", title: "Calorie Tracker", desc: "Search any food and get detailed nutrition info — calories, protein, carbs, and fat." },
            ].map((t, i) => (
              <Link key={i} href={t.href} className="tool-card">
                <div style={{ fontSize: 52, marginBottom: 20 }}>{t.emoji}</div>
                <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: "#111", marginBottom: 12 }}>{t.title}</h3>
                <p style={{ color: "#666", fontSize: 14, lineHeight: 1.75, marginBottom: 20 }}>{t.desc}</p>
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#111", borderBottom: "2px solid #caff00", paddingBottom: 2 }}>
                  Use Tool →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ background: "#caff00", padding: "88px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, background: "rgba(0,0,0,0.04)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -80, left: -40, width: 360, height: 360, background: "rgba(0,0,0,0.03)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(48px, 8vw, 96px)", color: "#000", lineHeight: 0.95, marginBottom: 20 }}>
            FIRST CLASS<br />IS FREE.
          </h2>
          <p style={{ color: "rgba(0,0,0,0.6)", fontSize: 16, fontWeight: 500, marginBottom: 36 }}>
            No commitment. Walk in any day — Mon to Sun, 6 AM to 9 PM.
          </p>
          <a href="https://wa.me/919054551360?text=Hi!%20I%20want%20a%20free%20trial%20at%20Sunny%27s%20Fitness." target="_blank" rel="noopener noreferrer" className="btn-black">
            Book on WhatsApp →
          </a>
        </div>
      </section>
    </>
  );
}
