import { useState } from "react";

const sampleData = [
  { id: 1, name: "Best Innovation Award 2023", organization: "Tech Excellence Foundation", image: "" },
  { id: 2, name: "Top Open Source Contributor", organization: "Global Dev Summit", image: "" },
  { id: 3, name: "Outstanding Research Recognition", organization: "AI Research Foundation", image: "" },
];

function GoldCard({ item, index }) {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const rotX = hovered ? (mouse.y - 0.5) * -18 : 0;
  const rotY = hovered ? (mouse.x - 0.5) * 18 : 0;
  const shineX = mouse.x * 100;
  const shineY = mouse.y * 100;

  return (
    <div
      style={{
        perspective: "900px",
        width: "100%",
        maxWidth: 380,
      }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setMouse({ x: 0.5, y: 0.5 }); }}
    >
      <div style={{
        transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) ${hovered ? "scale(1.04)" : "scale(1)"}`,
        transition: hovered ? "transform 0.1s ease" : "transform 0.6s cubic-bezier(.2,.8,.3,1)",
        transformStyle: "preserve-3d",
        borderRadius: 20,
        position: "relative",
        cursor: "pointer",
        animation: `cardIn 0.6s ease ${index * 0.12}s both`,
      }}>

        {/* Outer gold border glow */}
        <div style={{
          position: "absolute", inset: -1.5,
          borderRadius: 22,
          background: "linear-gradient(135deg, #f9e07a, #c8922a, #f5d060, #8b5e10, #f0c040, #fff0a0, #b8750e)",
          opacity: hovered ? 1 : 0.75,
          transition: "opacity 0.3s",
          zIndex: 0,
        }}/>

        {/* Card body */}
        <div style={{
          position: "relative",
          zIndex: 1,
          borderRadius: 20,
          overflow: "hidden",
          background: "linear-gradient(160deg, #1a1408 0%, #2d2006 30%, #1c1505 60%, #0e0d07 100%)",
          padding: "28px 28px 24px",
          minHeight: 200,
        }}>

          {/* Gold shimmer overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: `radial-gradient(ellipse 70% 60% at ${shineX}% ${shineY}%, rgba(255,220,80,0.18) 0%, rgba(200,150,30,0.06) 40%, transparent 70%)`,
            transition: hovered ? "none" : "background 0.6s",
            pointerEvents: "none",
            zIndex: 2,
          }}/>

          {/* Diagonal shine streak */}
          <div style={{
            position: "absolute", inset: 0,
            background: `linear-gradient(${105 + rotY * 2}deg, transparent 30%, rgba(255,230,100,${hovered ? 0.09 : 0.04}) 50%, transparent 70%)`,
            transition: "background 0.15s",
            pointerEvents: "none",
            zIndex: 2,
          }}/>

          {/* Top decorative line */}
          <div style={{
            position: "absolute", top: 0, left: "10%", right: "10%", height: 1,
            background: "linear-gradient(90deg, transparent, #f5d060cc, #fff8a0, #f5d060cc, transparent)",
            zIndex: 3,
          }}/>

          {/* Bottom decorative line */}
          <div style={{
            position: "absolute", bottom: 0, left: "10%", right: "10%", height: 1,
            background: "linear-gradient(90deg, transparent, #c8922a99, #f0c040cc, #c8922a99, transparent)",
            zIndex: 3,
          }}/>

          {/* Corner ornaments */}
          {[
            { top: 10, left: 10, rotate: 0 },
            { top: 10, right: 10, rotate: 90 },
            { bottom: 10, right: 10, rotate: 180 },
            { bottom: 10, left: 10, rotate: 270 },
          ].map((pos, i) => (
            <svg key={i} width="16" height="16" viewBox="0 0 16 16"
              style={{ position: "absolute", ...pos, transform: `rotate(${pos.rotate}deg)`, zIndex: 3, opacity: 0.7 }}>
              <path d="M1 1 L8 1 L1 8 Z" fill="none" stroke="#f5d060" strokeWidth="1"/>
              <circle cx="1" cy="1" r="1.5" fill="#f5d060"/>
            </svg>
          ))}

          {/* Content */}
          <div style={{ position: "relative", zIndex: 4 }}>

            {/* Header row: image + serial */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>

              {/* Achievement image or trophy placeholder */}
              <div style={{
                width: 58, height: 58,
                borderRadius: 14,
                background: "linear-gradient(135deg, #3a2800, #5a3e00)",
                border: "1px solid #f5d06055",
                display: "flex", alignItems: "center", justifyContent: "center",
                overflow: "hidden",
                boxShadow: "0 4px 16px #00000066, inset 0 1px 0 #f5d06033",
                flexShrink: 0,
              }}>
                {item.image ? (
                  <img src={item.image} alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <svg viewBox="0 0 40 40" width="34" height="34" fill="none">
                    <path d="M10 6h20v14a10 10 0 01-20 0V6z" fill="url(#tg)" opacity="0.95"/>
                    <path d="M30 11h4a4 4 0 010 8h-4M10 11H6a4 4 0 000 8h4"
                      stroke="#f5d060" strokeWidth="2" strokeLinecap="round" fill="none"/>
                    <rect x="17" y="20" width="6" height="5" rx="1" fill="#f5d060" opacity="0.85"/>
                    <rect x="13" y="25" width="14" height="3.5" rx="1.5" fill="#f5d060" opacity="0.9"/>
                    <rect x="10" y="28.5" width="20" height="3" rx="1.5" fill="#f5d060"/>
                    <defs>
                      <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f9e07a"/>
                        <stop offset="100%" stopColor="#c8922a"/>
                      </linearGradient>
                    </defs>
                  </svg>
                )}
              </div>

              {/* ID badge */}
              <div style={{
                background: "linear-gradient(135deg, #3a2800, #5a3e00)",
                border: "1px solid #f5d06044",
                borderRadius: 8,
                padding: "4px 10px",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <span style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: 8,
                  letterSpacing: 2,
                  color: "#c8922a",
                  textTransform: "uppercase",
                  lineHeight: 1,
                }}>No.</span>
                <span style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#f5d060",
                  lineHeight: 1.2,
                  textShadow: "0 0 12px #f5d06066",
                }}>{String(index + 1).padStart(2, "0")}</span>
              </div>
            </div>

            {/* Divider */}
            <div style={{
              height: 1,
              background: "linear-gradient(90deg, transparent, #f5d06066, #fff8a055, #f5d06066, transparent)",
              marginBottom: 16,
            }}/>

            {/* Achievement name */}
            <div style={{
              fontSize: 9,
              letterSpacing: 3,
              color: "#c8922a",
              textTransform: "uppercase",
              fontFamily: "'Cinzel', serif",
              marginBottom: 6,
              opacity: 0.8,
            }}>Achievement</div>
            <h3 style={{
              margin: "0 0 14px",
              fontFamily: "'Cinzel', serif",
              fontSize: 15,
              fontWeight: 700,
              lineHeight: 1.35,
              background: "linear-gradient(135deg, #f9e07a 0%, #fff0a0 40%, #c8922a 70%, #f5d060 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
              letterSpacing: 0.4,
            }}>{item.name}</h3>

            {/* Divider dots */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
              <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, #f5d06033)" }}/>
              {[0,1,2].map(d => (
                <div key={d} style={{ width: 3, height: 3, borderRadius: "50%", background: "#f5d060", opacity: 0.5 }}/>
              ))}
              <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, #f5d06033, transparent)" }}/>
            </div>

            {/* Organization */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                <circle cx="8" cy="8" r="6.5" stroke="#c8922a" strokeWidth="1.2"/>
                <path d="M5 8h6M8 5v6" stroke="#c8922a" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              <span style={{
                fontSize: 11,
                color: "#d4a94a",
                fontFamily: "'Cinzel', serif",
                letterSpacing: 0.5,
                fontWeight: 400,
                opacity: 0.85,
              }}>{item.organization}</span>
            </div>
          </div>
        </div>

        {/* Bottom reflection */}
        <div style={{
          height: 24,
          borderRadius: "0 0 20px 20px",
          background: "linear-gradient(180deg, rgba(200,146,42,0.15), transparent)",
          transform: "scaleY(-1)",
          opacity: 0.4,
          pointerEvents: "none",
          position: "absolute",
          bottom: -20,
          left: 4,
          right: 4,
          filter: "blur(4px)",
          zIndex: 0,
        }}/>
      </div>
    </div>
  );
}

export function AchievementTimeline({ achievementsData }) {
  const achievements = achievementsData;
  

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&display=swap');
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        * { box-sizing: border-box; }
      `}</style>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 24,
        // padding: 32,
        // background: "#0a0a0a",
        borderRadius: 20,
        justifyContent: "center",
        minHeight: 100,
        width:"100%",
        paddingBottom:10
      }}>
        {achievements.map((item, i) => (
          <GoldCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </>
  );
}