import { useState, useEffect, useRef } from "react";




const group        = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop&q=80';
const trust        = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop&q=80';
const leadership   = 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&h=600&fit=crop&q=80';
const meeting      = 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&h=600&fit=crop&q=80';
const doctorsGroup = 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&h=600&fit=crop&q=80';



const ITEMS = [
  {
    name: "Dr. Arjun Reddy",
    role: "MD (Internal Medicine) · Consultant Physician",
    img: group,
    stars: 4,
    text: "Joining DNA.MBA has been one of the most valuable professional decisions in my career. The alliance creates a space where medical professionals collaborate with clarity and integrity. The transparent subscription model reflects the ethical foundation DNA stands for. Through this platform, I have connected with like-minded leaders who are committed not just to practice medicine, but to elevate healthcare standards collectively."
  },
  {
    name: "Dr. Meera Nair",
    role: "MS (General Surgery) · Senior Consultant Surgeon",
    img: trust,
    stars: 4,
    text: "DNA.MBA is more than a network; it is a leadership ecosystem. The opportunity to engage with institutions, industry partners, and fellow clinicians within a benchmark-driven framework is truly empowering. Platforms like Health Buzz E-Magazine have given me professional visibility and meaningful engagement beyond my hospital practice."
  },
  {
    name: "Dr. Anjali Verma",
    role: "MBA (Hospital Administration) · Chief Operations Officer",
    img: leadership,
    stars: 5,
    text: "DNA.MBA strengthens institutional synergy by connecting leadership across multiple specialties. The structured programs, transparent engagement model, and long-term partnership approach make it a future-ready alliance for healthcare excellence."
  },
  {
    name: "Dr. Vivek Menon",
    role: "MD (Community Medicine) · Professor & Public Health Specialist",
    img: meeting,
    stars: 5,
    text: "Healthcare progress requires collaboration rooted in ethics. DNA.MBA brings clinicians, academics, and industry leaders together under a framework of excellence and accountability. It is refreshing to be part of an organization where integrity is not just stated, but practiced."
  },
  {
    name: "Dr. Karthik Sharma",
    role: "DM (Cardiology) · Medical Director",
    img: doctorsGroup,
    stars: 5,
    text: "What differentiates DNA.MBA is its principle of transparency. The single annual subscription model eliminates uncertainty and allows us to focus entirely on professional growth and collaboration. The alliance fosters ethical leadership and measurable impact—exactly what modern healthcare needs."
  }
];



export default function Testimonials({ useReveal }) {
  const [cur, setCur] = useState(0);
  const ref = useRef(null);
  useEffect(() => { if (ref.current) useReveal(ref.current); }, []);
  const t = ITEMS[cur];
  const prev = () => setCur((cur - 1 + ITEMS.length) % ITEMS.length);
  const next = () => setCur((cur + 1) % ITEMS.length);

  const navBtn = { width:48, height:48, borderRadius:"50%", border:"2px solid rgba(220,0,0,0.25)", background:"#fff", fontSize:"1.1rem", color:"#333", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0, transition:"all 0.3s", boxShadow:"0 4px 16px rgba(0,0,0,0.08)" };

  return (
    <section id="cs-testimonials" className="cs-section" ref={ref}
             style={{ background:"#fff", position:"relative", overflow:"hidden" }}>
      {/* Dot world-map BG */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        backgroundImage:"radial-gradient(circle 2px at 50% 50%, rgba(220,0,0,0.12) 0%, transparent 100%)",
        backgroundSize:"20px 20px", opacity:0.5,
      }}/>

      <div className="cs-container" style={{ position:"relative" }}>
        <div className="cs-reveal" style={{ textAlign:"center", marginBottom:50 }}>
          <span className="cs-label">Client Reviews</span>
          <h2 className="cs-heading">Our Client Reviews</h2>
        </div>

        <div className="cs-reveal" style={{ display:"flex", alignItems:"center", gap:18, maxWidth:900, margin:"0 auto" }}>
          <button style={navBtn} onClick={prev}
                  onMouseEnter={e=>{e.currentTarget.style.background="var(--c-grad)";e.currentTarget.style.borderColor="var(--c-primary)";e.currentTarget.style.color="#fff";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.borderColor="rgba(220,0,0,0.25)";e.currentTarget.style.color="#333";}}>←</button>

          {/* Card */}
          <div key={cur} style={{
            flex:1, display:"flex", background:"#fff", borderRadius:16,
            boxShadow:"0 8px 40px rgba(0,0,0,0.1)", overflow:"hidden",
            animation:"csSlideIn 0.4s ease",
          }}>
            <div style={{ flex:"0 0 220px", position:"relative" }}>
              <img src={t.img} alt={t.name} style={{ width:"100%", height:"100%", minHeight:260, objectFit:"cover", display:"block" }}/>
              {/* Red left border accent */}
              <div style={{ position:"absolute", left:0, top:0, bottom:0, width:5, background:"var(--c-grad)" }}/>
            </div>
            <div style={{ flex:1, padding:"32px 36px", display:"flex", flexDirection:"column", gap:14 }}>
              <div style={{ fontSize:"2.2rem", color:"var(--c-primary)", lineHeight:1 }}>❝</div>
              <p style={{ fontSize:"0.93rem", color:"#555", lineHeight:1.75, flex:1 }}>{t.text}</p>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <h4 style={{ fontSize:"1rem", fontWeight:700, color:"#222", marginBottom:3 }}>{t.name}</h4>
                  <p style={{ fontSize:"0.8rem", color:"#999" }}>{t.role}</p>
                </div>
                <div style={{ color:"#f59e0b", fontSize:"1rem", letterSpacing:"0.08em" }}>{"★".repeat(t.stars)}</div>
              </div>
            </div>
          </div>

          <button style={navBtn} onClick={next}
                  onMouseEnter={e=>{e.currentTarget.style.background="var(--c-grad)";e.currentTarget.style.borderColor="var(--c-primary)";e.currentTarget.style.color="#fff";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.borderColor="rgba(220,0,0,0.25)";e.currentTarget.style.color="#333";}}>→</button>
        </div>

        {/* Dots */}
        <div style={{ display:"flex", justifyContent:"center", gap:10, marginTop:28 }}>
          {ITEMS.map((_, i) => (
            <button key={i} onClick={() => setCur(i)} style={{
              width: i===cur ? 24 : 10, height:10, borderRadius:5,
              background: i===cur ? "var(--c-primary)" : "rgba(220,0,0,0.2)",
              border:"none", cursor:"pointer",
              transition:"width 0.3s, background 0.3s",
            }}/>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes csSlideIn { from{opacity:0;transform:translateX(18px)} to{opacity:1;transform:translateX(0)} }
        @media(max-width:768px){
          #cs-testimonials [style*="flex:0 0 220px"]{display:none!important}
          #cs-testimonials button[style*="width:48"]{display:none!important}
        }
      `}</style>
    </section>
  );
}
