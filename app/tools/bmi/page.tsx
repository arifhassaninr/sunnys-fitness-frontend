"use client";
import { useState } from "react";

type Category = { label: string; color: string; tip: string };

function getBMICategory(bmi: number): Category {
  if (bmi < 18.5) return { label: "Underweight", color: "#3b82f6", tip: "Consider a weight gain program with diet counseling." };
  if (bmi < 25) return { label: "Normal Weight", color: "#caff00", tip: "Great! Maintain with regular exercise and balanced diet." };
  if (bmi < 30) return { label: "Overweight", color: "#f59e0b", tip: "Join our weight loss program for great results!" };
  return { label: "Obese", color: "#ef4444", tip: "Our trainers can help you reach a healthy weight safely." };
}

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [result, setResult] = useState<null | { bmi: number; cat: Category }>(null);

  function calculate() {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) return;
    let bmi: number;
    if (unit === "metric") {
      bmi = w / ((h / 100) ** 2);
    } else {
      bmi = (703 * w) / (h ** 2);
    }
    setResult({ bmi: Math.round(bmi * 10) / 10, cat: getBMICategory(bmi) });
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "#0d0d0d", border: "1px solid #222", color: "#fff",
    fontFamily: "'DM Sans',sans-serif", fontSize: 16, padding: "16px", outline: "none",
    transition: "border-color 0.2s", textAlign: "center",
  };

  const ranges = [
    { label: "Underweight", range: "< 18.5", color: "#3b82f6" },
    { label: "Normal", range: "18.5 – 24.9", color: "#caff00" },
    { label: "Overweight", range: "25 – 29.9", color: "#f59e0b" },
    { label: "Obese", range: "≥ 30", color: "#ef4444" },
  ];

  return (
    <>
      <section style={{ paddingTop: 140, paddingBottom: 60, background: "#080808", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(202,255,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(202,255,0,0.02) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="tag">Free Tool</div>
          <h1 style={{ fontSize: "clamp(56px, 8vw, 96px)", lineHeight: 0.95 }}>
            BMI<br /><span style={{ color: "var(--accent)" }}>CALCULATOR</span>
          </h1>
          <p style={{ color: "#666", marginTop: 20, maxWidth: 480 }}>Know your Body Mass Index instantly. Understand your health category and get personalized advice.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
            {/* Calculator */}
            <div>
              {/* Unit toggle */}
              <div style={{ display: "flex", marginBottom: 28, border: "1px solid #222" }}>
                {(["metric", "imperial"] as const).map(u => (
                  <button key={u} onClick={() => { setUnit(u); setResult(null); setHeight(""); setWeight(""); }}
                    style={{ flex: 1, padding: "12px", background: unit === u ? "var(--accent)" : "transparent", color: unit === u ? "#000" : "#666", fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", border: "none", cursor: "pointer", transition: "all 0.2s" }}>
                    {u === "metric" ? "Metric (cm/kg)" : "Imperial (in/lbs)"}
                  </button>
                ))}
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", color: "#555", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                  Height ({unit === "metric" ? "cm" : "inches"})
                </label>
                <input style={inputStyle} type="number" placeholder={unit === "metric" ? "e.g. 170" : "e.g. 67"}
                  value={height} onChange={e => setHeight(e.target.value)}
                  onFocus={e => (e.target as HTMLElement).style.borderColor = "var(--accent)"}
                  onBlur={e => (e.target as HTMLElement).style.borderColor = "#222"} />
              </div>

              <div style={{ marginBottom: 28 }}>
                <label style={{ display: "block", color: "#555", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                  Weight ({unit === "metric" ? "kg" : "lbs"})
                </label>
                <input style={inputStyle} type="number" placeholder={unit === "metric" ? "e.g. 65" : "e.g. 143"}
                  value={weight} onChange={e => setWeight(e.target.value)}
                  onFocus={e => (e.target as HTMLElement).style.borderColor = "var(--accent)"}
                  onBlur={e => (e.target as HTMLElement).style.borderColor = "#222"} />
              </div>

              <button onClick={calculate} className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 14, padding: "16px" }}>
                Calculate BMI
              </button>

              {/* Result */}
              {result && (
                <div style={{ marginTop: 28, background: "#0d0d0d", border: `2px solid ${result.cat.color}`, padding: "32px", textAlign: "center", animation: "fadeUp 0.4s ease" }}>
                  <div style={{ color: "#666", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Your BMI</div>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 80, lineHeight: 1, color: result.cat.color }}>{result.bmi}</div>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: result.cat.color, marginBottom: 16 }}>{result.cat.label}</div>
                  <p style={{ color: "#777", fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>{result.cat.tip}</p>
                  <a href="https://wa.me/919054551360?text=Hi!%20I%20calculated%20my%20BMI%20and%20want%20guidance%20from%20your%20trainer."
                    target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: 13 }}>
                    Get Expert Guidance →
                  </a>
                </div>
              )}
            </div>

            {/* BMI Table */}
            <div>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 40, marginBottom: 24 }}>BMI CATEGORIES</h2>
              {ranges.map((r, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", background: "#0d0d0d", marginBottom: 2, borderLeft: `4px solid ${r.color}` }}>
                  <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: r.color }}>{r.label}</span>
                  <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#555" }}>{r.range}</span>
                </div>
              ))}

              <div style={{ marginTop: 32, background: "rgba(202,255,0,0.05)", border: "1px solid rgba(202,255,0,0.15)", padding: "24px" }}>
                <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, color: "var(--accent)", marginBottom: 12 }}>💡 WHY DOES BMI MATTER?</h3>
                <p style={{ color: "#666", fontSize: 13, lineHeight: 1.8 }}>
                  BMI is a quick indicator of your weight status. However, it doesn&apos;t measure muscle mass or fat distribution. For a complete body analysis, consult our certified trainers at Sunny&apos;s Fitness.
                </p>
              </div>

              <div style={{ marginTop: 20, background: "#0d0d0d", border: "1px solid #1a1a1a", padding: "24px" }}>
                <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, marginBottom: 12 }}>WANT A DETAILED ANALYSIS?</h3>
                <p style={{ color: "#666", fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>
                  Visit Sunny&apos;s Fitness for a complete body composition analysis, personalized workout plan, and diet consultation.
                </p>
                <a href="/membership" className="btn-outline" style={{ fontSize: 12 }}>View Membership Plans</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
