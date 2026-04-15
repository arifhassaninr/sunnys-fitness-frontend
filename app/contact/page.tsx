"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = `Hi Sunny's Fitness!\n\nName: ${form.name}\nPhone: ${form.phone}\nInterested in: ${form.service}\nMessage: ${form.message}`;
    window.open(`https://wa.me/919054551360?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <>
      <section style={{ paddingTop: 140, paddingBottom: 80, background: "#0a0a0a", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)", backgroundSize: "48px 48px", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="eyebrow">Get in Touch</div>
          <h1 style={{ fontSize: "clamp(56px,8vw,96px)", color: "#fff", lineHeight: 0.95 }}>
            CONTACT<br /><span style={{ color: "#caff00" }}>US</span>
          </h1>
          <p style={{ color: "#888", marginTop: 20, maxWidth: 480, lineHeight: 1.75 }}>Mon to Sun, 6AM to 9PM. Walk in anytime or reach us on WhatsApp instantly.</p>
        </div>
      </section>

      <section className="section" style={{ background: "#f5f5f0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 60, alignItems: "start" }}>
            {/* Info */}
            <div>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 40, color: "#111", marginBottom: 32, letterSpacing: "0.03em" }}>FIND US</h2>
              {[
                { icon: "📍", label: "Address", value: "5th Floor, Sumbridhi Garden, Opposite City Bazar, Subhash Nagar, Saraidhela, Dhanbad - 828127" },
                { icon: "📞", label: "Phone", value: "09054551360", href: "tel:+919054551360" },
                { icon: "💬", label: "WhatsApp", value: "Click to chat instantly", href: "https://wa.me/919054551360" },
                { icon: "⏰", label: "Hours", value: "Monday – Sunday: 6:00 AM – 9:00 PM" },
                { icon: "📸", label: "Instagram", value: "@sunnysfitnessdhanbad", href: "https://instagram.com/sunnysfitnessdhanbad" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, padding: "18px 0", borderBottom: "1px solid #e5e5e5" }}>
                  <span style={{ fontSize: 20, flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <div style={{ color: "#999", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ color: "#111", fontSize: 14, fontWeight: 600, textDecoration: "none", borderBottom: "1.5px solid #caff00" }}>{item.value}</a>
                    ) : (
                      <div style={{ color: "#444", fontSize: 14, fontWeight: 500, lineHeight: 1.5 }}>{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 28, background: "#fff", border: "1.5px solid #ebebeb", height: 180, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
                <span style={{ fontSize: 32 }}>🗺️</span>
                <a href="https://maps.google.com/?q=Sunny's+Fitness+Saraidhela+Dhanbad" target="_blank" rel="noopener noreferrer" className="btn-black" style={{ fontSize: 12, padding: "10px 20px" }}>
                  Open in Google Maps →
                </a>
              </div>
            </div>

            {/* Form */}
            <div style={{ background: "#fff", border: "1.5px solid #ebebeb", padding: "40px 36px" }}>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, color: "#111", marginBottom: 6, letterSpacing: "0.03em" }}>SEND A MESSAGE</h2>
              <p style={{ color: "#999", fontSize: 14, fontWeight: 500, marginBottom: 28 }}>Opens WhatsApp with your message pre-filled.</p>

              {sent && (
                <div style={{ background: "#f0fff0", border: "1.5px solid #caff00", color: "#111", padding: "12px 16px", marginBottom: 20, fontSize: 14, fontWeight: 600 }}>
                  ✓ Opening WhatsApp...
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <input className="form-input" type="text" placeholder="Your Name *" required
                  value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                <input className="form-input" type="tel" placeholder="Phone Number *" required
                  value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                <select className="form-input" style={{ cursor: "pointer" }}
                  value={form.service} onChange={e => setForm({...form, service: e.target.value})}>
                  <option value="">Interested In...</option>
                  <option>General Membership</option>
                  <option>Personal Training</option>
                  <option>Yoga Classes</option>
                  <option>Zumba Classes</option>
                  <option>CrossFit</option>
                  <option>Diet Counseling</option>
                  <option>Free Trial</option>
                </select>
                <textarea className="form-input" style={{ height: 110, resize: "vertical" }}
                  placeholder="Your Message..."
                  value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                <button type="submit" className="btn-lime" style={{ width: "100%", justifyContent: "center", fontSize: 14 }}>
                  Send via WhatsApp →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
