import { useState } from "react";
import { GoTrophy } from "react-icons/go";


const sampleData = [
  { id: 1, name: "Best Innovation Award 2023", organization: "Tech Excellence Foundation", image: "" },
  { id: 2, name: "Top Open Source Contributor", organization: "Global Dev Summit", image: "" },
  { id: 3, name: "Outstanding Research Recognition", organization: "AI Research Foundation", image: "" },
];

function RoseGoldCard({ item, index }) {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const rotX = hovered ? (mouse.y - 0.5) * -14 : 0;
  const rotY = hovered ? (mouse.x - 0.5) * 14 : 0;

  return (
    <div
      style={{ perspective: "900px", width: "100%", maxWidth: 340 }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setMouse({ x: 0.5, y: 0.5 }); }}
    >
      <div style={{
        transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) ${hovered ? "scale(1.03)" : "scale(1)"}`,
        transition: hovered ? "transform 0.1s ease" : "transform 0.6s cubic-bezier(.2,.8,.3,1)",
        transformStyle: "preserve-3d",
        borderRadius: 20,
        position: "relative",
        cursor: "pointer",
        animation: `cardIn 0.6s ease ${index * 0.12}s both`,
      }}>

        {/* Outer border */}
        <div style={{
          position: "absolute", inset: -1.5,
          borderRadius: 22,
          background: "linear-gradient(135deg, #f5c4a8, #e8896a, #c85a3a, #f5c4a8)",
          opacity: hovered ? 1 : 0.6,
          transition: "opacity 0.3s",
          zIndex: 0,
        }}/>

        {/* Card body */}
        <div style={{
          position: "relative",
          zIndex: 1,
          borderRadius: 20,
          overflow: "hidden",
          background: "#fdf4ee",
          padding: "28px 26px 22px",
          minHeight: 190,
        }}>

          {/* Left accent stripe */}
          <div style={{
            position: "absolute", left: 0, top: 0, bottom: 0, width: 5,
            background: "linear-gradient(180deg, #e8896a, #c85a3a)",
            borderRadius: "20px 0 0 20px",
          }}/>

          {/* Shimmer overlay on hover */}
          <div style={{
            position: "absolute", inset: 0,
            background: `radial-gradient(ellipse 70% 60% at ${mouse.x * 100}% ${mouse.y * 100}%, rgba(232,137,106,0.12) 0%, transparent 65%)`,
            transition: hovered ? "none" : "background 0.6s",
            pointerEvents: "none",
            zIndex: 2,
          }}/>

          {/* Corner brackets */}
          {[
            { top: 10, left: 10, borderTop: "1.5px solid #e8896a", borderLeft: "1.5px solid #e8896a" },
            { top: 10, right: 10, borderTop: "1.5px solid #e8896a", borderRight: "1.5px solid #e8896a" },
            { bottom: 10, left: 10, borderBottom: "1.5px solid #e8896a", borderLeft: "1.5px solid #e8896a" },
            { bottom: 10, right: 10, borderBottom: "1.5px solid #e8896a", borderRight: "1.5px solid #e8896a" },
          ].map((s, i) => (
            <div key={i} style={{ position: "absolute", width: 12, height: 12, ...s, zIndex: 3 }}/>
          ))}

          {/* Content */}
          <div style={{ position: "relative", zIndex: 4 }}>

            {/* Header row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>

              {/* Trophy icon */}
              <div style={{
                width: 52, height: 52,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #f5c4a8, #e8896a)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                {item.image ? (
                  <img src={item.image} alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
                ) : (
                  <GoTrophy size={24} color="rgba(80,30,15,0.85)" />
                )}
              </div>

              {/* NO. badge */}
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <span style={{
                  fontFamily: "'Josefin Sans', sans-serif",
                  fontSize: 9, letterSpacing: "0.2em",
                  color: "#c87a60", textTransform: "uppercase", lineHeight: 1.4,
                }}>No.</span>
                <span style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 28, fontWeight: 700,
                  color: "#c87a60",
                  lineHeight: 1,
                }}>{String(index + 1).padStart(2, "0")}</span>
              </div>
            </div>

            {/* Label */}
            <div style={{
              fontFamily: "'Josefin Sans', sans-serif",
              fontSize: 9, fontWeight: 600,
              letterSpacing: "0.22em", textTransform: "uppercase",
              color: "#c87a60", marginBottom: 5,
            }}>Achievement</div>

            {/* Title */}
            <h3 style={{
              margin: "0 0 16px",
              fontFamily: "'Playfair Display', serif",
              fontSize: 17, fontWeight: 700,
              color: "#3a1a10", lineHeight: 1.3,
            }}>{item.name}</h3>

            {/* Divider */}
            <div style={{
              height: 1, background: "rgba(200,120,90,0.2)", marginBottom: 14,
            }}/>

            {/* Organization */}
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <div style={{
                width: 16, height: 16, borderRadius: "50%",
                border: "1.5px solid #c87a60",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#c87a60", fontSize: 12, fontWeight: 300, lineHeight: 1,
                flexShrink: 0,
              }}>+</div>
              <span style={{
                fontSize: 12, color: "#a05040",
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: "0.04em",
              }}>{item.organization}</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export function AchievementTimeline({ achievementsData }) {
  const achievements = achievementsData;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Josefin+Sans:wght@300;400;600&family=DM+Sans:wght@300;400;500&display=swap');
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
        borderRadius: 20,
        justifyContent: "center",
        minHeight: 100,
        width: "100%",
        paddingBottom: 10,
      }}>
        {achievements.map((item, i) => (
          <RoseGoldCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </>
  );
}