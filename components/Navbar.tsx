"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/membership", label: "Membership" },
  { href: "/trainers", label: "Trainers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/tools/bmi", label: "BMI Tool" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "#fff",
        borderBottom: scrolled ? "1px solid #ebebeb" : "1px solid #ebebeb",
        boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.06)" : "none",
        transition: "box-shadow 0.3s ease",
      }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, background: "#111", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 19, color: "#caff00", lineHeight: 1 }}>SF</span>
            </div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: "#111", letterSpacing: "0.05em", lineHeight: 1 }}>SUNNY&apos;S FITNESS</div>
              <div style={{ fontSize: 10, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 1 }}>Saraidhela, Dhanbad</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="desk-links">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={`nav-link${pathname === l.href ? " active" : ""}`}>{l.label}</Link>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }} className="desk-cta">
            <a href="tel:+919054551360" style={{ fontSize: 13, color: "#555", textDecoration: "none", fontWeight: 600 }}>📞 09054551360</a>
            <a href="https://wa.me/919054551360" target="_blank" rel="noopener noreferrer" className="btn-lime" style={{ padding: "10px 20px", fontSize: 12 }}>Join Now</a>
          </div>

          {/* Mobile burger */}
          <button onClick={() => setOpen(!open)} className="burger-btn" style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <svg width="24" height="24" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round">
              {open ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></>}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{ background: "#fff", borderTop: "1px solid #ebebeb", padding: "8px 24px 24px" }}>
            {links.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                display: "block", padding: "13px 0", fontSize: 15, fontWeight: 600,
                color: pathname === l.href ? "#111" : "#666",
                borderBottom: "1px solid #f5f5f5", textDecoration: "none",
              }}>{l.label}</Link>
            ))}
            <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
              <a href="https://wa.me/919054551360" className="btn-lime">Join Now</a>
            </div>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 900px) { .desk-links { display: none !important; } }
        @media (max-width: 760px) { .desk-cta { display: none !important; } .burger-btn { display: block !important; } }
      `}</style>
    </>
  );
}
