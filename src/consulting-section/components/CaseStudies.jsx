import { useState, useEffect, useRef, useCallback } from "react";

const EVENTS = [
  {
    id: 1,
    label: "Events In DNA",
    title: "Global Finance Summit",
    quote: '"Increased sales productivity frees selling time and saves millions"',
    desc: "A premier gathering of finance leaders discussing market trends, investment strategies and economic forecasts for the year ahead.",
    tags: ["Finance", "Strategy", "Growth", "M&A Advisory"],
    cta: "View All Events",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80",
  },
  {
    id: 2,
    label: "Events In DNA",
    title: "Growth Hacking Conference",
    quote: '"Real change is possible — and tomorrow doesn\'t have to look like today"',
    desc: "Unlock the latest growth strategies and digital transformation techniques for scaling businesses rapidly across emerging markets.",
    tags: ["Growth", "Strategy", "Finance"],
    cta: "View All Events",
    img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900&q=80",
  },
  {
    id: 3,
    label: "Events In DNA",
    title: "M&A Leaders Forum",
    quote: '"The best deals are built on trust, data, and decisive action"',
    desc: "Exclusive forum for deal-makers and advisors navigating complex mergers, acquisitions and restructuring across global markets.",
    tags: ["M&A Advisory", "Finance", "Strategy"],
    cta: "View All Events",
    img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=900&q=80",
  },
  {
    id: 4,
    label: "Events In DNA",
    title: "Corporate Strategy Retreat",
    quote: '"Vision without execution is hallucination — make it happen"',
    desc: "An immersive two-day retreat for executives crafting long-term vision and competitive market positioning with industry experts.",
    tags: ["Strategy", "Growth", "Finance"],
    cta: "View All Events",
    img: "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=900&q=80",
  },
];

export default function CaseStudies({ useReveal }) {
  const [current, setCurrent] = useState(0);
  const [paused,  setPaused]  = useState(false);
  const [animDir, setAnimDir] = useState(null); // "left" | "right"
  const [visible, setVisible] = useState(true);

  const sectionRef  = useRef(null);
  const autoRef     = useRef(null);
  const revealedRef = useRef(false);
  const total       = EVENTS.length;

  /* ── entrance reveal ── */
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          e.target.querySelectorAll(".cs-reveal, .cs-reveal-left, .cs-reveal-right")
            .forEach((el) => el.classList.add("cs-in"));
        }
      });
    }, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  /* ── slide transition ── */
  const goTo = useCallback((rawIdx, dir) => {
    if (!visible) return;
    const idx = ((rawIdx % total) + total) % total;
    setAnimDir(dir || (rawIdx >= current ? "left" : "right"));
    setVisible(false);
    setTimeout(() => {
      setCurrent(idx);
      setVisible(true);
      setAnimDir(null);
    }, 340);
  }, [current, total, visible]);

  /* ── auto-scroll ── */
  const startAuto = useCallback(() => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % total;
        setAnimDir("left");
        setVisible(false);
        setTimeout(() => { setCurrent(next); setVisible(true); setAnimDir(null); }, 340);
        return prev; // actual update happens in setTimeout
      });
    }, 4000);
  }, [total]);

  useEffect(() => { startAuto(); return () => clearInterval(autoRef.current); }, [startAuto]);
  useEffect(() => { paused ? clearInterval(autoRef.current) : startAuto(); }, [paused, startAuto]);

  const ev = EVENTS[current];

  /* ── arrow style ── */
  const arrowBase = {
    width: 50, height: 50, borderRadius: "50%",
    border: "2px solid rgba(200,0,0,0.4)",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(8px)",
    color: "#aa0000", fontSize: "1.15rem",
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", flexShrink: 0,
    boxShadow: "0 4px 18px rgba(0,0,0,0.12)",
    transition: "all 0.28s ease",
  };
  const arrowIn  = (e) => Object.assign(e.currentTarget.style, { background:"linear-gradient(135deg,#ff0000,#1a0000)", color:"#fff", borderColor:"transparent", transform:"scale(1.1)" });
  const arrowOut = (e) => Object.assign(e.currentTarget.style, { background:"rgba(255,255,255,0.95)", color:"#aa0000", borderColor:"rgba(200,0,0,0.4)", transform:"scale(1)" });

  return (
    <section
      id="cs-cases"
      className="cs-section"
      ref={sectionRef}
      style={{ background: "#fff", position: "relative", overflow: "hidden" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* watermark */}
      <div style={{
        position: "absolute", fontFamily: "var(--font-heading,serif)",
        fontSize: "clamp(100px,14vw,180px)", fontWeight: 800,
        color: "rgba(200,0,0,0.03)", top: 0, left: "50%",
        transform: "translateX(-50%)", pointerEvents: "none",
        whiteSpace: "nowrap", lineHeight: 1,
      }}>04</div>

      <div className="cs-container">

        {/* ── slide content — original 2-col layout ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr",
            gap: 80,
            alignItems: "center",
            opacity: visible ? 1 : 0,
            transform: visible
              ? "translateX(0)"
              : animDir === "left"
              ? "translateX(-32px)"
              : "translateX(32px)",
            transition: "opacity 0.32s ease, transform 0.32s ease",
          }}
        >
          {/* LEFT: text */}
          <div className="cs-reveal-left" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{
              display: "block", fontSize: "0.78rem", fontWeight: 700,
              letterSpacing: "0.12em", textTransform: "uppercase",
              color: "#cc0000",
            }}>{ev.label}</span>

            <h2 style={{
              fontFamily: "var(--font-heading,serif)",
              fontSize: "clamp(1.75rem,3vw,2.5rem)",
              fontWeight: 800, lineHeight: 1.15,
              color: "#0a0a0a", margin: 0,
            }}>{ev.title}</h2>

            <p style={{ fontSize: "0.95rem", lineHeight: 1.75, color: "#555" }}>
              {ev.desc}
            </p>

            <blockquote style={{
              fontStyle: "italic", fontSize: "1.05rem",
              color: "var(--c-primary,#cc0000)", lineHeight: 1.55,
              borderLeft: "3px solid var(--c-primary,#cc0000)",
              paddingLeft: 16, margin: 0,
            }}>
              {ev.quote}
            </blockquote>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {ev.tags.map((t) => (
                <span key={t} style={{
                  padding: "5px 14px",
                  background: "rgba(220,0,0,0.08)",
                  color: "var(--c-primary,#cc0000)",
                  fontSize: "0.76rem", fontWeight: 700,
                  borderRadius: "var(--radius-pill,50px)",
                  letterSpacing: "0.04em",
                }}>{t}</span>
              ))}
            </div>

            {/* nav row: arrows + counter + CTA */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6, flexWrap: "wrap" }}>
              {/* prev */}
              <button
                aria-label="Previous"
                style={arrowBase}
                onClick={() => goTo(current - 1, "right")}
                onMouseEnter={arrowIn} onMouseLeave={arrowOut}
              >←</button>

              {/* counter */}
              <span style={{
                fontSize: "0.82rem", fontWeight: 700, color: "#aaa",
                letterSpacing: "0.08em", minWidth: 52, textAlign: "center",
              }}>
                {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>

              {/* next */}
              <button
                aria-label="Next"
                style={arrowBase}
                onClick={() => goTo(current + 1, "left")}
                onMouseEnter={arrowIn} onMouseLeave={arrowOut}
              >→</button>

              {/* CTA */}
              <a
                href="?isLogin=true"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "12px 24px",
                  background: "linear-gradient(135deg,#ff0000,#000)",
                  color: "#fff",
                  fontSize: "0.78rem", fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  borderRadius: "50px",
                  textDecoration: "none",
                  boxShadow: "0 8px 24px rgba(200,0,0,0.3)",
                  transition: "transform 0.25s, box-shadow 0.25s",
                  marginLeft: 4,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 12px 30px rgba(200,0,0,0.4)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 8px 24px rgba(200,0,0,0.3)"; }}
              >
                {ev.cta} →
              </a>
            </div>

            {/* dot indicators */}
            <div style={{ display: "flex", gap: 8 }}>
              {EVENTS.map((_, i) => (
                <button key={i} onClick={() => goTo(i)} style={{
                  width: i === current ? 28 : 8, height: 8,
                  borderRadius: 4, border: "none", padding: 0, cursor: "pointer",
                  background: i === current
                    ? "linear-gradient(135deg,#ff0000,#6a0000)"
                    : "rgba(200,0,0,0.18)",
                  transition: "width 0.35s ease, background 0.3s ease",
                }}/>
              ))}
            </div>
          </div>

          {/* RIGHT: image — exactly like original CaseStudies */}
          <div className="cs-reveal-right" style={{ position: "relative" }}>
            {/* border frame */}
            <div style={{
              position: "absolute", top: -14, right: -14, bottom: 14, left: 14,
              border: "3px solid rgba(220,0,0,0.25)", borderRadius: 12, zIndex: 0,
            }}/>

            <img
              key={ev.id}           /* re-mount on slide change for fade */
              src={ev.img}
              alt={ev.title}
              style={{
                width: "100%", height: 460, objectFit: "cover",
                borderRadius: 12, position: "relative", zIndex: 1,
                boxShadow: "var(--shadow-dark, 0 12px 40px rgba(0,0,0,0.35))",
                animation: "csFadeImg 0.5s ease",
              }}
            />

            {/* red accent bar */}
            <div style={{
              position: "absolute", bottom: -14, right: -6,
              width: 6, height: 180, zIndex: 2,
              background: "linear-gradient(to bottom,var(--c-primary,#cc0000),rgba(220,0,0,0.08))",
              borderRadius: 4,
            }}/>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes csFadeImg {
          from { opacity: 0; transform: scale(1.03); }
          to   { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 900px) {
          #cs-cases .cs-container > div {
            grid-template-columns: 1fr !important;
            gap: 50px !important;
          }
        }
        @media (max-width: 560px) {
          #cs-cases img { height: 260px !important; }
        }
      `}</style>
    </section>
  );
}
