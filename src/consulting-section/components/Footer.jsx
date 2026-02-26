import logo from "../../assets/dnalogo.png"



export default function Footer() {
  return (
    <footer style={{ background:"var(--c-black)", position:"relative", overflow:"hidden", paddingTop:70 }}>
      {/* Dot BG */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        backgroundImage:"radial-gradient(circle, rgba(220,0,0,0.1) 1px, transparent 1px)",
        backgroundSize:"42px 42px", opacity:0.5,
      }}/>

      <div className="cs-container" style={{
        position:"relative", zIndex:1,
        display:"grid", gridTemplateColumns:"1.2fr 0.8fr 1.2fr", gap:60, paddingBottom:60,
      }}>
        {/* Contact */}
        <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
          <h3 style={{ fontFamily:"var(--font-heading)", fontSize:"1.15rem", fontWeight:700, color:"#fff" }}>Contact</h3>
          {[
            { icon:"📍", text:"Atlas Apartment,Banjara Hills,Hyderabad" },
            { icon:"✉️", text:"support@dna.hi9.in" },
            { icon:"📞", text:"+91 7799456356" },
          ].map((item, i) => (
            <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", fontSize:"0.86rem", color:"rgba(255,255,255,0.55)", lineHeight:1.55 }}>
              <span style={{ flexShrink:0 }}>{item.icon}</span>
              <span style={{ whiteSpace:"pre-line" }}>{item.text}</span>
            </div>
          ))}

          {/* Logo card */}
          <div style={{
            display:"flex", alignItems:"center", gap:10, background:"#fff",
            padding:"12px 16px", borderRadius:10, maxWidth:170, marginTop:8,
          }}>
              <img src={logo}></img>          
          </div>
        </div>

        {/* Links */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <h3 style={{ fontFamily:"var(--font-heading)", fontSize:"1.15rem", fontWeight:700, color:"#fff", marginBottom:4 }}>Quick Link</h3>
          {["Home","About","Features","Testimonials","Blogs","Contact"].map(l => (
            <a key={l} href={`/${l.toLocaleLowerCase()}#cs-${l.toLowerCase().replace(" ","")}`}
               style={{ fontSize:"0.88rem", color:"rgba(255,255,255,0.55)", transition:"color 0.25s, padding-left 0.25s", display:"block" }}
               onMouseEnter={e=>{e.currentTarget.style.color="var(--c-primary)";e.currentTarget.style.paddingLeft="6px";}}
               onMouseLeave={e=>{e.currentTarget.style.color="rgba(255,255,255,0.55)";e.currentTarget.style.paddingLeft="0";}}>{l}</a>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <h3 style={{ fontFamily:"var(--font-heading)", fontSize:"1.15rem", fontWeight:700, color:"#fff" }}>Newsletter</h3>
          <div style={{ display:"flex" }}>
            <input type="email" placeholder="Enter your email address"
                   style={{ flex:1, padding:"12px 14px", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", borderRight:"none", borderRadius:"8px 0 0 8px", color:"#fff", fontSize:"0.82rem", outline:"none" }}/>
            <button style={{ padding:"12px 18px", background:"var(--c-grad)", color:"#fff", fontSize:"0.8rem", fontWeight:700, borderRadius:"0 8px 8px 0", border:"none", cursor:"pointer", whiteSpace:"nowrap" }}>
              Subscribe
            </button>
          </div>
          {/* <div style={{ display:"flex", gap:10, marginTop:4 }}>
            {["f","tw","in","G"].map(s => (
              <a key={s} href="#" style={{
                width:36, height:36, borderRadius:"50%",
                border:"1px solid rgba(255,255,255,0.15)",
                display:"flex", alignItems:"center", justifyContent:"center",
                color:"rgba(255,255,255,0.45)", fontSize:"0.68rem", fontWeight:700,
                transition:"all 0.3s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.background="var(--c-grad)";e.currentTarget.style.borderColor="var(--c-primary)";e.currentTarget.style.color="#fff";e.currentTarget.style.transform="translateY(-2px)";}}
              onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor="rgba(255,255,255,0.15)";e.currentTarget.style.color="rgba(255,255,255,0.45)";e.currentTarget.style.transform="none";}}>{s}</a>
            ))}
          </div> */}
        </div>
      </div>

      <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", padding:"16px 0", position:"relative", zIndex:1 }}>
        <div className="cs-container">
          <p style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.35)", textAlign:"right" }}>
            © 2026 DNA All Right Reserved.
          </p>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ footer .cs-container{grid-template-columns:1fr 1fr!important} }
        @media(max-width:560px){ footer .cs-container{grid-template-columns:1fr!important} footer p{text-align:center!important} }
      `}</style>
    </footer>
  );
}
