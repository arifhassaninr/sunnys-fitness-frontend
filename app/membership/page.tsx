"use client";
import Link from "next/link";

const plans = [
  { name: "Monthly", duration: "1 Month", price: "₹1,500", popular: false,
    features: ["Full gym access","Group classes (Yoga, Zumba)","Locker facility","Steam & shower","Free Wi-Fi","Diet tips"] },
  { name: "Quarterly", duration: "3 Months", price: "₹3,800", popular: true,
    features: ["Everything in Monthly","1 Personal training session/month","Diet consultation","Progress tracking","Priority equipment access","Nutrition guidance"] },
  { name: "Half-Yearly", duration: "6 Months", price: "₹6,500", popular: false,
    features: ["Everything in Quarterly","2 Personal training sessions/month","Full diet counseling","Body composition analysis","Invite guests (2x/month)","Dedicated trainer"] },
  { name: "Annual", duration: "12 Months", price: "₹11,000", popular: false,
    features: ["Everything in Half-Yearly","Unlimited personal training","Complete diet plan","Quarterly body assessments","Bring guests anytime","VIP locker"] },
];

const faqs = [
  { q: "Is there a joining fee?", a: "No joining fee! You only pay the membership amount. First trial class is completely free." },
  { q: "Can I freeze my membership?", a: "Yes! You can freeze for up to 1 month per year in case of illness or travel." },
  { q: "Are classes included?", a: "Yes, all plans include group classes — Yoga, Zumba, CrossFit, and Aerobics." },
  { q: "What are the timings?", a: "Open 7 days a week — Monday to Sunday, 6:00 AM to 9:00 PM." },
  { q: "Is it open for women?", a: "Absolutely! Sunny's Fitness is a unisex gym with separate zones and all facilities for women." },
];

export default function Membership() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 120, paddingBottom: 72, background: "#f5f5f0", borderBottom: "1px solid #ebebeb" }}>
        <div className="container">
          <div className="eyebrow">Transparent Pricing</div>
          <h1 style={{ fontSize: "clamp(56px, 8vw, 96px)", color: "#111", lineHeight: 0.95 }}>MEMBERSHIP<br />PLANS</h1>
          <div style={{ width: 56, height: 3, background: "#caff00", margin: "16px 0 20px" }} />
          <p style={{ color: "#666", maxWidth: 480, fontSize: 16, lineHeight: 1.7 }}>No hidden fees. No long contracts. Just pure fitness at honest prices.</p>
        </div>
      </section>

      {/* Plans */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {plans.map((p, i) => (
              <div key={i} style={{
                background: p.popular ? "#111" : "#fff",
                border: p.popular ? "2px solid #caff00" : "1.5px solid #ebebeb",
                padding: "40px 32px",
                position: "relative",
                transition: "all 0.3s ease",
              }}
                className={p.popular ? "" : "plan-card"}>
                {p.popular && (
                  <div style={{ position: "absolute", top: -1, right: 24, background: "#caff00", color: "#000", fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", padding: "5px 12px" }}>Best Value</div>
                )}
                <div style={{ marginBottom: 28 }}>
                  <div style={{ color: p.popular ? "#888" : "#999", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>{p.duration}</div>
                  <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, color: p.popular ? "#caff00" : "#111", letterSpacing: "0.03em" }}>{p.name}</h3>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 52, color: p.popular ? "#fff" : "#111", lineHeight: 1, marginTop: 8 }}>{p.price}</div>
                </div>
                <div style={{ borderTop: `1px solid ${p.popular ? "#222" : "#f0f0f0"}`, paddingTop: 24, marginBottom: 28 }}>
                  {p.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, color: p.popular ? "#bbb" : "#555", fontSize: 13, fontWeight: 500, padding: "8px 0", borderBottom: `1px solid ${p.popular ? "#1a1a1a" : "#f8f8f8"}` }}>
                      <span style={{ color: p.popular ? "#caff00" : "#111", fontWeight: 700, flexShrink: 0 }}>✓</span> {f}
                    </div>
                  ))}
                </div>
                <a href={`https://wa.me/919054551360?text=Hi!%20I%20want%20the%20${p.name}%20plan.`}
                  target="_blank" rel="noopener noreferrer"
                  className={p.popular ? "btn-lime" : "btn-black"}
                  style={{ width: "100%", justifyContent: "center" }}>
                  Get Started →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities strip */}
      <section style={{ background: "#f5f5f0", padding: "64px 0", borderTop: "1px solid #ebebeb", borderBottom: "1px solid #ebebeb" }}>
        <div className="container">
          <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 44, color: "#111", textAlign: "center", marginBottom: 40, letterSpacing: "0.03em" }}>ALL PLANS INCLUDE</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {["Free Wi-Fi","Free Car Parking","Steam Room","Shower Facility","Locker Room","24/7 Music","CCTV Security","Certified Trainers"].map((a, i) => (
              <div key={i} className="amenity-pill">
                <span style={{ color: "#111", fontWeight: 700 }}>✓</span>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 56, color: "#111", marginBottom: 48, textAlign: "center" }}>COMMON QUESTIONS</h2>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderBottom: "1px solid #f0f0f0", padding: "24px 0" }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 10, color: "#111" }}>Q: {f.q}</div>
              <div style={{ color: "#666", fontSize: 14, lineHeight: 1.75 }}>{f.a}</div>
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <a href="https://wa.me/919054551360" target="_blank" rel="noopener noreferrer" className="btn-black">Ask on WhatsApp →</a>
          </div>
        </div>
      </section>
    </>
  );
}
