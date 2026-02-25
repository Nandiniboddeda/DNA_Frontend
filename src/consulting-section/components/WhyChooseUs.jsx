import { TrendingUp, UserCheck, Users } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const STATS = [
  { n:2, label:"Members" },
  { n:3,  label:"Admins" },
  { n:11,  label:"Events Completed" },
  { n:1, label:"DNA" },
];

const FEATURES = [
  { icon:<UserCheck size={32} />, title:"Verify & Register",  desc:"Complete our secure medical verification process and create your professional profile" },
  { icon:<Users size={32} />, title:"Join Chapters",  desc:"Connect with relevant chapters and start building your professional network" },
  { icon:<TrendingUp size={32} />, title:"Collaborate & Grow",   desc:"Share knowledge, refer patients, and advance your medical career" },
];

function Count({ target, run }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let v = 0;
    const step = target / (1800 / 16);
    const t = setInterval(() => {
      v += step;
      if (v >= target) { setVal(target); clearInterval(t); }
      else setVal(Math.floor(v));
    }, 16);
    return () => clearInterval(t);
  }, [run, target]);
  return <>{val}</>;
}

export default function WhyChooseUs({ useReveal }) {
  const ref = useRef(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setRun(true);
          e.target.querySelectorAll(".cs-reveal-left,.cs-reveal-right").forEach(el => el.classList.add("cs-in"));
        }
      });
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cs-why" ref={ref} style={{ display:"flex", minHeight:480 }}>
      {/* Left: dark with stats */}
      <div className="cs-reveal-left" style={{
        flex:1, background:"var(--c-black)", position:"relative", overflow:"hidden",
      }}>
        <div style={{
          position:"absolute", inset:0, pointerEvents:"none",
          backgroundImage:"radial-gradient(circle, rgba(220,0,0,0.15) 1px, transparent 1px)",
          backgroundSize:"40px 40px", opacity:0.6,
        }}/>
        <div style={{ position:"relative", zIndex:1, padding:"80px 60px" }}>
          {/* <span className="cs-label cs-label--light">Why Choose Us</span> */}
          <h2 className="cs-heading cs-heading--light">
Why Choose Us          </h2>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", marginTop:40 }}>
            {STATS.map((s, i) => (
              <div key={i} style={{
                padding:"22px 18px",
                borderLeft: (i===0||i===2) ? "none" : "1px solid rgba(255,255,255,0.1)",
                borderBottom: (i===0||i===1) ? "1px solid rgba(255,255,255,0.1)" : "none",
              }}>
                <div style={{ fontFamily:"var(--font-heading)", fontSize:"2.3rem", fontWeight:800, color:"#fff", lineHeight:1, marginBottom:6 }}>
                  <Count target={s.n} run={run}/>
                </div>
                <div style={{ fontSize:"0.75rem", color:"rgba(255,255,255,0.5)", letterSpacing:"0.04em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: red gradient with features */}
      <div className="cs-reveal-right" style={{
        flex:1, background:"var(--c-grad)", position:"relative",
      }}>
        <div style={{ padding:"60px 60px 60px 50px", display:"flex", flexDirection:"column", gap:32, height:"100%",justifyContent:"center" }}>
          {FEATURES.map((f, i) => (
            <div key={i} style={{ display:"flex", gap:20, alignItems:"flex-start" }}>
              <div style={{
                width:58, height:58, borderRadius:"50%",
                border:"2px solid rgba(255,255,255,0.5)",
                background:"white",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:"1.4rem", flexShrink:0,
                transition:"background 0.3s, transform 0.3s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.22)";e.currentTarget.style.transform="scale(1.06)";}}
              onMouseLeave={e=>{e.currentTarget.style.background="white";e.currentTarget.style.transform="scale(1)";}}>
                {f.icon}
              </div>
              <div>
                <h4 style={{ fontSize:"0.8rem", fontWeight:700, letterSpacing:"0.1em", color:"#fff", marginBottom:8 }}>{f.title}</h4>
                <p style={{ fontSize:"0.85rem", color:"rgba(255,255,255,0.75)", lineHeight:1.6, fontWeight:300 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
        {/* GET A QUOTE tab */}
        {/* <a href="#cs-contact" style={{
          position:"absolute", right:-40, top:"50%",
          transform:"translateY(-50%) rotate(90deg)",
          background:"#fff", color:"var(--c-primary)",
          fontSize:"0.68rem", fontWeight:700, letterSpacing:"0.2em",
          padding:"10px 20px", borderRadius:"6px 6px 0 0",
          boxShadow:"var(--shadow-dark)", whiteSpace:"nowrap",
          transition:"background 0.3s, color 0.3s", zIndex:10,
        }}
        onMouseEnter={e=>{e.currentTarget.style.background="var(--c-black)";e.currentTarget.style.color="#fff";}}
        onMouseLeave={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.color="var(--c-primary)";}}>
          GET A QUOTE
        </a> */}
      </div>

      <style>{`
        @media(max-width:900px){
          #cs-why{flex-direction:column!important}
          #cs-why > div > div{padding:60px 36px!important}
          #cs-why a[style*="rotate(90deg)"]{display:none!important}
        }
        @media(max-width:480px){
          #cs-why > div > div{padding:44px 20px!important}
        }
      `}</style>
    </section>
  );
}
