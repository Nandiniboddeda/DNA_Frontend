import { useEffect, useRef } from "react";

const TEAM = [
  { name:"Steve Smith",   role:"Chief Consultant", img:"https://i.pravatar.cc/200?img=47" },
  { name:"Abelina Smith", role:"Chief Consultant", img:"https://i.pravatar.cc/200?img=32" },
  { name:"Adam Smith",    role:"Chief Consultant", img:"https://i.pravatar.cc/200?img=12" },
];

export default function Team({ useReveal }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll(".cs-team-card").forEach((el, i) => {
            setTimeout(() => { el.style.opacity="1"; el.style.transform="translateY(0)"; }, i * 140);
          });
          e.target.querySelectorAll(".cs-reveal").forEach(el => el.classList.add("cs-in"));
        }
      });
    }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cs-team" className="cs-section" ref={ref}
             style={{ background:"#f7f5f5", position:"relative", overflow:"hidden" }}>
      <div style={{
        position:"absolute", fontFamily:"var(--font-heading)", fontSize:"clamp(100px,14vw,180px)",
        fontWeight:800, color:"rgba(220,0,0,0.04)", top:0, left:"50%",
        transform:"translateX(-50%)", pointerEvents:"none", whiteSpace:"nowrap", lineHeight:1,
      }}>05</div>

      <div className="cs-container">
        <div className="cs-reveal" style={{ textAlign:"center", marginBottom:60 }}>
          <span className="cs-label">Professional Team</span>
          <h2 className="cs-heading">Advisors &amp; Specialists</h2>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:2 }}>
          {TEAM.map((m, i) => (
            <div key={i} className="cs-team-card"
                 style={{
                   borderTop:"2px solid rgba(220,0,0,0.2)",
                   padding:"40px 24px",
                   opacity:0, transform:"translateY(30px)",
                   transition:"opacity 0.6s ease, transform 0.6s ease",
                 }}
                 onMouseEnter={e=>{e.currentTarget.style.background="rgba(220,0,0,0.03)";}}
                 onMouseLeave={e=>{e.currentTarget.style.background="transparent";}}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", gap:14 }}>
                <div style={{ position:"relative", width:140, height:140 }}>
                  <img src={m.img} alt={m.name} style={{ width:140, height:140, borderRadius:"50%", objectFit:"cover", position:"relative", zIndex:1 }}/>
                  {/* Ring on hover handled inline */}
                  <div style={{
                    position:"absolute", inset:-6, borderRadius:"50%",
                    border:"2px solid transparent", transition:"border-color 0.3s, transform 0.3s",
                  }}
                  className="cs-team-ring"/>
                </div>
                <div style={{ width:60, height:2, background:"rgba(220,0,0,0.2)", borderRadius:2, transition:"width 0.3s, background 0.3s" }}/>
                <h4 style={{ fontSize:"0.8rem", fontWeight:700, letterSpacing:"0.12em", color:"var(--c-primary)" }}>{m.name.toUpperCase()}</h4>
                <p style={{ fontSize:"0.85rem", color:"#888" }}>{m.role}</p>
                <div style={{ display:"flex", gap:8 }}>
                  {["f","tw","in"].map(s => (
                    <a key={s} href="#" style={{
                      width:30, height:30, borderRadius:"50%",
                      border:"1px solid rgba(220,0,0,0.2)",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:"0.62rem", fontWeight:700, color:"#aaa",
                      transition:"all 0.3s",
                    }}
                    onMouseEnter={e=>{e.currentTarget.style.background="var(--c-grad)";e.currentTarget.style.borderColor="var(--c-primary)";e.currentTarget.style.color="#fff";}}
                    onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor="rgba(220,0,0,0.2)";e.currentTarget.style.color="#aaa";}}>{s}</a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          #cs-team [style*="grid-template-columns:repeat(3"]{grid-template-columns:1fr!important}
          #cs-team .cs-team-card{border-top:none!important;border-left:2px solid rgba(220,0,0,0.2)!important}
        }
      `}</style>
    </section>
  );
}
