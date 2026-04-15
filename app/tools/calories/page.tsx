"use client";
import { useState } from "react";

interface FoodItem {
  name: string; calories: number; protein_g: number;
  carbohydrates_total_g: number; fat_total_g: number; serving_size_g: number;
}

export default function CalorieTracker() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function search() {
    if (!query.trim()) return;
    setLoading(true); setError(""); setResults([]);
    try {
      const res = await fetch(`/api/calories?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.items) setResults(data.items);
      else setError("No results found. Try a different food name.");
    } catch {
      setError("Error fetching data. Please try again.");
    }
    setLoading(false);
  }

  const popular = ["Rice 1 cup","Roti","Dal","Chicken breast 100g","Paneer 100g","Banana","Egg","Milk 1 glass","Apple","Samosa"];

  return (
    <>
      <section style={{ paddingTop: 140, paddingBottom: 60, background: "#080808", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(202,255,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(202,255,0,0.02) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="tag">Free Nutrition Tool</div>
          <h1 style={{ fontSize: "clamp(56px, 8vw, 96px)", lineHeight: 0.95 }}>
            CALORIE<br /><span style={{ color: "var(--accent)" }}>TRACKER</span>
          </h1>
          <p style={{ color: "#666", marginTop: 20, maxWidth: 480 }}>Search any food to instantly get calories, protein, carbs, and fat content.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          {/* Search */}
          <div style={{ display: "flex", gap: 0, marginBottom: 16 }}>
            <input
              style={{ flex: 1, background: "#0d0d0d", border: "1px solid #222", borderRight: "none", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 15, padding: "16px 20px", outline: "none" }}
              placeholder="Search food... (e.g. 'chicken breast', 'rice', 'banana')"
              value={query} onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && search()}
              onFocus={e => (e.target as HTMLElement).style.borderColor = "var(--accent)"}
              onBlur={e => (e.target as HTMLElement).style.borderColor = "#222"}
            />
            <button onClick={search} disabled={loading} className="btn-primary" style={{ padding: "16px 24px", flexShrink: 0 }}>
              {loading ? "..." : "Search"}
            </button>
          </div>

          {/* Popular searches */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 40 }}>
            <span style={{ color: "#444", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "6px 0", alignSelf: "center" }}>Popular:</span>
            {popular.map(p => (
              <button key={p} onClick={() => { setQuery(p); }}
                style={{ background: "#111", border: "1px solid #222", color: "#888", fontFamily: "'DM Sans',sans-serif", fontSize: 12, padding: "6px 12px", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; (e.currentTarget as HTMLElement).style.color = "var(--accent)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#222"; (e.currentTarget as HTMLElement).style.color = "#888"; }}>
                {p}
              </button>
            ))}
          </div>

          {error && <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", padding: "14px 20px", marginBottom: 20, fontSize: 14 }}>{error}</div>}

          {loading && (
            <div style={{ textAlign: "center", padding: "40px", color: "#555" }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, color: "var(--accent)", marginBottom: 8 }}>SEARCHING...</div>
            </div>
          )}

          {results.map((item, i) => (
            <div key={i} style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", padding: "28px 32px", marginBottom: 2, transition: "border-color 0.2s" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = "#333"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "#1a1a1a"}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 8 }}>
                <div>
                  <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, textTransform: "capitalize", marginBottom: 4 }}>{item.name}</h3>
                  <div style={{ color: "#555", fontSize: 12 }}>Per {item.serving_size_g}g serving</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 48, color: "var(--accent)", lineHeight: 1 }}>{Math.round(item.calories)}</div>
                  <div style={{ color: "#555", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" }}>Calories (kcal)</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
                {[
                  { label: "Protein", val: item.protein_g, color: "#3b82f6", unit: "g" },
                  { label: "Carbs", val: item.carbohydrates_total_g, color: "#f59e0b", unit: "g" },
                  { label: "Fat", val: item.fat_total_g, color: "#ef4444", unit: "g" },
                ].map((m, j) => (
                  <div key={j} style={{ background: "#111", padding: "16px", textAlign: "center", borderTop: `3px solid ${m.color}` }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: m.color }}>{Math.round(m.val * 10) / 10}{m.unit}</div>
                    <div style={{ color: "#555", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 4 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* CTA */}
          <div style={{ marginTop: 48, background: "rgba(202,255,0,0.05)", border: "1px solid rgba(202,255,0,0.15)", padding: "32px", textAlign: "center" }}>
            <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, marginBottom: 8 }}>WANT A PERSONALIZED DIET PLAN?</h3>
            <p style={{ color: "#666", fontSize: 14, marginBottom: 24 }}>Our certified nutritionists create custom meal plans based on your goals, lifestyle, and budget.</p>
            <a href="https://wa.me/919054551360?text=Hi!%20I%20want%20a%20personalized%20diet%20plan%20from%20Sunny%27s%20Fitness." target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Diet Consultation →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
