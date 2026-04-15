"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#111", borderTop: "4px solid #caff00" }}>
      <div className="container" style={{ paddingTop: 60, paddingBottom: 32 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, background: "#caff00", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "#000" }}>SF</span>
              </div>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#fff", letterSpacing: "0.06em" }}>
                Sunny&apos;s Fitness
              </span>
            </div>
            <p style={{ color: "#555", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
              Dhanbad&apos;s top-rated gym. Certified trainers, modern equipment, complete fitness solutions.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                { href: "https://www.instagram.com/sunnysfitnessdhanbad/", icon: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg> },
                { href: "https://www.facebook.com/sunnysfitnessdhanbad/", icon: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ width: 36, height: 36, border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", color: "#666", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#caff00"; (e.currentTarget as HTMLElement).style.color = "#000"; (e.currentTarget as HTMLElement).style.borderColor = "#caff00"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#666"; (e.currentTarget as HTMLElement).style.borderColor = "#333"; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, marginBottom: 20, color: "#caff00", letterSpacing: "0.08em" }}>Quick Links</h4>
            {[["Home","/"],["Services","/services"],["Membership","/membership"],["Trainers","/trainers"],["Gallery","/gallery"],["Contact","/contact"]].map(([label, href]) => (
              <Link key={href} href={href} style={{ display: "block", color: "#555", fontSize: 14, textDecoration: "none", padding: "5px 0", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#fff"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#555"}>
                → {label}
              </Link>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, marginBottom: 20, color: "#caff00", letterSpacing: "0.08em" }}>Services</h4>
            {["Gymming","Yoga & Meditation","Zumba","CrossFit","Aerobics","Personal Training","Diet Counseling"].map(s => (
              <div key={s} style={{ color: "#555", fontSize: 14, padding: "5px 0" }}>→ {s}</div>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, marginBottom: 20, color: "#caff00", letterSpacing: "0.08em" }}>Visit Us</h4>
            {[
              { icon: "📍", text: "5th Floor, Sumbridhi Garden, Opp. City Bazar, Saraidhela, Dhanbad-828127" },
              { icon: "📞", text: "09054551360", href: "tel:+919054551360" },
              { icon: "⏰", text: "Mon–Sun: 6:00 AM – 9:00 PM" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 10, color: "#555", fontSize: 13, padding: "6px 0" }}>
                <span style={{ flexShrink: 0 }}>{item.icon}</span>
                {item.href ? <a href={item.href} style={{ color: "#caff00", textDecoration: "none" }}>{item.text}</a> : <span>{item.text}</span>}
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid #222", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: "#444", fontSize: 13 }}>© 2026 Sunny&apos;s Fitness. All rights reserved.</p>
          <p style={{ color: "#444", fontSize: 13 }}>Rated <span style={{ color: "#caff00" }}>4.6★</span> · 218+ Reviews on Justdial</p>
        </div>
      </div>
    </footer>
  );
}
