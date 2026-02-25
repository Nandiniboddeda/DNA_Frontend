import { useEffect, useRef, useState } from "react";
import doctorImg from "../../assets/men.png"
import doctorWomen from "../../assets/Women.png"
import dnaLogo from '../../assets/dnalogo.png';
import navbarBackground from '../../assets/navbar_background.png';
import heroBackground from '../../assets/bg.jpg.jpeg';
import bannerShape from '../../assets/banner_background_shape.png';
import womenImage from '../../assets/Women.png';
import menImage from '../../assets/men.png';
import {
  Users,
  Stethoscope,
  Network,
  Shield,
  TrendingUp,
  Award,
  BookOpen,
  Video,
  MessageCircle,
  Calendar,
  CheckCircle,
  ArrowRight,
  Play,
  Star,
  Heart,
  Activity,
  Globe,
  Clock,
  Target,
  Zap,
  UserCheck,
  FileText,
  BarChart3,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Brain,
  Baby,
  Bone,
  Eye,
  Radio,
  Microscope,
  Ambulance,
  User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Login from '../../components/Login';
import Register from '../../components/Register';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import "../../components/LandingPage.css"



const SOCIALS = ["G", "in", "tw", "f"];

export default function Hero() {
  const textRef = useRef(null);
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
      const [currentImageIndex, setCurrentImageIndex] = useState(0);
    
  
const words = ['Connect', 'Collaborate', 'Elevate'];
  const images = [womenImage, menImage];


  useEffect(() => {
     const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2000); // Change word every 2 seconds
    if (!textRef.current) return;
    const els = textRef.current.querySelectorAll(".cs-hero-anim");
    els.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(32px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 200 + i * 180);
    });

        return () => clearInterval(interval);

  }, []);
    

  // return(
  //       <div className="dna-landing">

  //   <section  className="hero">
  //    <div className="hero-background">
  //             <img
  //               src={heroBackground}
  //               alt="Hero Background"
  //               className="hero-bg-image"
  //             />
    
  //             <div className="hero-overlay"></div>
    
  //             <div className="hero-banner-shape">
  //               <img
  //                 src={bannerShape}
  //                 alt="Banner Shape"
  //                 className="banner-shape-image"
  //               />
  //             </div>
  //           </div>
    
  //           <div className="hero-content">
    
  //             {/* LEFT CONTENT */}
  //             <div className="hero-left-content">
  //               <div className="hero-main-title">
  //                 <h1>A Globally Trusted</h1>
  //                 <h1>Healthcare Alliance</h1>
  //               </div>
    
  //               <div className="hero-scrolling-text">
  //                 <span>Let's</span>
  //                 <div className="scrolling-words">
  //                   {words.map((word, index) => (
  //                     <span
  //                       key={index}
  //                       className={`scrolling-word ${index === currentWordIndex ? "active" : ""
  //                         }`}
  //                     >
  //                       {word}
  //                     </span>
  //                   ))}
  //                 </div>
  //               </div>
  //             </div>
    
  //             {/* RIGHT IMAGE SLIDER */}
  //             <div className="hero-right-content">
  //               <div className="image-slider">
  //                 {images.map((image, index) => (
  //                   <img
  //                     key={index}
  //                     src={image}
  //                     alt={`Hero ${index}`}
  //                     className={`hero-slide-image ${index === currentImageIndex ? "active" : ""
  //                       }`}
  //                   />
  //                 ))}
  //               </div>
  //             </div>
    
  //           </div>
  //         </section>
  //         </div>
  // )

  return (
    <section id="cs-home" style={{
      position:"relative", minHeight:"100vh",
      background: "var(--c-black)",
      display:"flex", alignItems:"center",
      overflow:"hidden", paddingTop:68
    }}>
      {/* BG gradient blob */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        background:"radial-gradient(ellipse 70% 80% at 65% 55%, rgba(180,0,0,0.35) 0%, transparent 65%), radial-gradient(ellipse 50% 70% at 10% 50%, rgba(100,0,0,0.4) 0%, transparent 60%)",
      }}/>
      {/* Dot grid */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        backgroundImage:"radial-gradient(circle, rgba(255,0,0,0.25) 1px, transparent 1px)",
        backgroundSize:"44px 44px", opacity:0.35,
        animation:"csPulse 7s ease-in-out infinite",
      }}/>

      {/* Social bar */}
      <div style={{
        position:"absolute", left:20, top:"50%", transform:"translateY(-50%)",
        display:"flex", flexDirection:"column", gap:10, zIndex:10,
      }} className="cs-social-bar">
        {SOCIALS.map(s => (
          <a key={s} href="#" style={{
            width:38, height:38, borderRadius:"50%",
            border:"1px solid rgba(255,0,0,0.3)",
            background:"rgba(255,0,0,0.08)",
            display:"flex", alignItems:"center", justifyContent:"center",
            color:"rgba(255,255,255,0.55)", fontSize:"0.7rem", fontWeight:700,
            transition:"all 0.3s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background="var(--c-grad)"; e.currentTarget.style.borderColor="var(--c-primary)"; e.currentTarget.style.color="#fff"; }}
          onMouseLeave={e => { e.currentTarget.style.background="rgba(255,0,0,0.08)"; e.currentTarget.style.borderColor="rgba(255,0,0,0.3)"; e.currentTarget.style.color="rgba(255,255,255,0.55)"; }}>
            {s}
          </a>
        ))}
      </div>

      {/* Content */}
      <div className="cs-container" style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        gap:40, minHeight:"calc(100vh - 68px)", padding:"60px 24px",
      }}>
        <div style={{ flex:1, maxWidth:600 }} ref={textRef}>
          {/* <div className="cs-hero-anim" style={{
            display:"inline-block", padding:"6px 18px",
            background:"rgba(255,0,0,0.15)", border:"1px solid rgba(255,0,0,0.4)",
            borderRadius:"var(--radius-pill)", color:"#ff8888",
            fontSize:"0.75rem", fontWeight:700, letterSpacing:"0.14em",
            textTransform:"uppercase", marginBottom:22,
          }}>Consulting Agency</div> */}

          <h1 className="cs-hero-anim" style={{
            fontFamily:"var(--font-heading)", fontWeight:800, color:"#fff",
            fontSize:"clamp(2.2rem, 5vw, 3.8rem)", lineHeight:1.1, marginBottom:22,
          }}>
            Globally Trusted<br />
            <span style={{
              display:"inline-block",
              border:"2px solid rgba(255,255,255,0.35)",
              padding:"3px 16px", borderRadius:6,
              background:"rgba(255,0,0,0.1)",
            }}>Healthcare Alliance</span>
          </h1>

          {/* <p className="cs-hero-anim" style={{
            fontSize:"1rem", color:"rgba(255,255,255,0.65)",
            lineHeight:1.75, maxWidth:500, marginBottom:36, fontWeight:300,
          }}>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
            eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non.
          </p>

          <div className="cs-hero-anim" style={{ display:"flex", gap:14, flexWrap:"wrap" ,color:"white"}}>
            <a href="#cs-about" className="cs-btn cs-btn--primary">Get Started →</a>
            <a href="#cs-services" className="cs-btn cs-btn--outline">Our Services</a>
          </div> */}
        </div>

        {/* Hero images */}
        <div style={{
          flex:"0 0 auto", position:"relative",
          width:"min(460px, 42vw)", height:520,
        }} className="cs-hero-imgs">
          {/* <img
            src={doctorImg}
            alt="consultant"
            style={{
              position:"absolute", bottom:0, right:0,
              height:500, width:"auto", objectFit:"cover",
              objectPosition:"top", borderRadius:"16px 16px 0 0", zIndex:2,
              filter:"drop-shadow(0 0 30px rgba(220,0,0,0.3))",
            }}/> */}
          <img
            src="https://plus.unsplash.com/premium_photo-1681843126728-04eab730febe?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="consultant 2"
            style={{
              position:"absolute", bottom:0, right:10,
              height:500, width:"auto", objectFit:"cover",
              objectPosition:"top", borderRadius:"16px 16px 0 0", zIndex:1,
              filter:"brightness(0.5) drop-shadow(0 0 20px rgba(0,0,0,0.5))",
            }}/>
          {/* glow */}
          <div style={{
            position:"absolute", bottom:0, right:0,
            width:400, height:300, pointerEvents:"none",
            background:"radial-gradient(ellipse at bottom, rgba(220,0,0,0.25) 0%, transparent 70%)",
          }}/>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)",
        display:"flex", flexDirection:"column", alignItems:"center", gap:6,
        color:"rgba(255,255,255,0.3)", fontSize:"0.65rem", letterSpacing:"0.18em",
      }}>
        <div style={{
          width:1, height:40,
          background:"linear-gradient(to bottom, rgba(255,0,0,0.6), transparent)",
          animation:"csScrollLine 1.6s ease-in-out infinite",
        }}/>
        SCROLL
      </div>

      <style>{`
        @keyframes csPulse { 0%,100%{opacity:.35} 50%{opacity:.6} }
        @keyframes csScrollLine { 0%,100%{transform:scaleY(1);opacity:1} 50%{transform:scaleY(.4);opacity:.2} }
        @media(max-width:768px){
          .cs-hero-imgs{display:none!important}
          .cs-social-bar{display:none!important}
        }
      `}</style>
    </section>
  );
}
