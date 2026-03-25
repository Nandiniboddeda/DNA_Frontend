import { Mail, PhoneCall, Speaker, User2, Verified, Volume1, Volume1Icon, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import DNALogo from "../../Common/DNALogo";
import useWindowSize from "../../../../helpers/windowSize";

/* ─────────────────────────────────────────────
   DEFAULT DATA  (mirrors your profileData shape)
───────────────────────────────────────────── */
const DEFAULT = {
  _id: "1",
  profileImage:
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face",
  fullName: "Dr. Glenn Ficarra",
  designation: "Cardiologist",
  email: "glenn@example.com",
  phone: "+1 (555) 123-4567",
  bio: "A highly experienced cardiologist with over 15 years of practice. Specialising in interventional cardiology and heart-failure management.",
  hospitalName: "City General Hospital",
  introVideo: "https://www.youtube.com/watch?v=9XFXPFjNZEc",
  totalExperience: 15,
  workExperience: [
    { id: 1, hospital: "City General Hospital", duration: { from: "2015", to: "Present" }, role: "Senior Cardiologist" },
    { id: 2, hospital: "Metro Heart Institute", duration: { from: "2010", to: "2015" }, role: "Cardiologist" },
  ],
  education: [
    { id: 1, degree: "MD Cardiology", university: "Harvard Medical School", year: "2008" },
    { id: 2, degree: "MBBS", university: "Johns Hopkins University", year: "2004" },
  ],
  achievements: [
    { id: 1, name: "Best Cardiologist Award", organization: "AHA", image: "" },
    { id: 2, name: "Research Excellence", organization: "NIH", image: "" },
  ],
  videos: [
    { id: 1, title: "Heart Health Tips", url: "https://www.youtube.com/watch?v=9XFXPFjNZEc" },
    { id: 2, title: "Patient Care", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
  ],
  files: [],
  gallery: [
    { id: 1, url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=300&h=300&fit=crop", caption: "Conference 2023" },
    { id: 2, url: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300&h=300&fit=crop", caption: "Surgery" },
    { id: 3, url: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&h=300&fit=crop", caption: "Lab" },
    { id: 4, url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=300&fit=crop", caption: "Team" },
  ],
  stats: { patientsTreated: 4800, surgeriesPerformed: 320, researchPapers: 14, awardsWon: 6, yearsActive: 15, satisfactionRate: 98 },
  socialLinks: { linkedin: "#", twitter: "#", website: "#" },
  availability: {
    monday: "9:00 AM - 5:00 PM", tuesday: "9:00 AM - 5:00 PM",
    wednesday: "9:00 AM - 3:00 PM", thursday: "9:00 AM - 5:00 PM",
    friday: "9:00 AM - 2:00 PM", saturday: "Closed", sunday: "Closed",
  },
  specialties: ["Interventional Cardiology", "Heart Failure", "Echocardiography"],
  languages: ["English", "Spanish"],
  certifications: ["FACC", "FESC"],
  publications: [],
  testimonials: [],
  role: "doctor",
};


/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function DoctorProfileCard({ profileData, className ,fromShareView=false,bottomSections}) {
  const p = { ...DEFAULT, ...(profileData || {}) };
  const [activeTab, setActiveTab] = useState("Overview");
  const [playIntro, setPlayIntro] = useState(true);
  const [playingVideo, setPlayingVideo] = useState(null);

  const windowSize=useWindowSize()

  const sectionRef=useRef(null)


    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isPhotoHovered, setIsPhotoHovered] = useState(false);
  const [isVideoHovered, setIsVideoHovered] = useState(false);
  const photoIntervalRef = useRef(null);

  // Helper functions for video URLs
  const getYouTubeId = (url) => {
    if (!url) return null;
    const m = url.match(/(?:v=|youtu\.be\/)([^&\s]+)/);
    return m ? m[1] : null;
  };

  const getDriveId = (url) => {
    if (!url) return null;
    const m = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    return m ? m[1] : null;
  };

  const isYouTube = p.introVideo?.includes("youtube.com") || p.introVideo?.includes("youtu.be");
  const isDrive = p.introVideo?.includes("drive.google.com");
  const driveId = getDriveId(p.introVideo);
  
  const vid = getYouTubeId(p.introVideo);
  const videoCount = p.videos?.length ?? 0;
  const photoCount = p.gallery?.length ?? 0;

  // Photo slideshow effect
  useEffect(() => {
    if (p.gallery?.length > 1) {
      photoIntervalRef.current = setInterval(() => {
        setCurrentPhotoIndex((prevIndex) => (prevIndex + 1) % p.gallery.length);
      }, 2000);

      return () => {
        if (photoIntervalRef.current) {
          clearInterval(photoIntervalRef.current);
        }
      };
    }
  }, [p.gallery?.length]);

  const TABS = ["Overview", "Experience", "Education", "Videos", "Photos"];

  /* ── section heading ── */
  const SHead = ({ children }) => (
    <div style={{ fontSize: 14, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2.5, color: "#777", marginBottom: 14, paddingBottom: 6, borderBottom: "1px solid #2c2c2c" }}>
      {children}
    </div>
  );

  const iframeRef = useRef(null);

useEffect(() => {
  if (iframeRef.current) {
    iframeRef.current.src += "&autoplay=1&mute=1";
  }
}, []);

  /* ── timeline ── */
  const TimelineItem = ({ top, sub, meta, last }) => (
    <div style={{ display: "flex", gap: 14, marginBottom: last ? 0 : 20 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 5 }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f5c518", flexShrink: 0 }} />
        {!last && <div style={{ flex: 1, width: 1, background: "#333", marginTop: 4 }} />}
      </div>
      <div style={{ paddingBottom: last ? 0 : 4 }}>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>{top}</div>
        <div style={{ color: "gray", fontSize: 15, marginTop: 2 }}>{sub}</div>
        <div style={{ color: "#888", fontSize: 15, marginTop: 2 }}>{meta}</div>
      </div>
    </div>
  );

  /* ── tab content ── */
  const renderTab = () => {
    switch (activeTab) {
      case "Experience":
        return (
          <div>
            {/* <SHead>Work Experience</SHead> */}
            {p.workExperience?.length
              ? p.workExperience.map((e, i) => (
                <TimelineItem key={e.id} top={e.role} sub={e.hospital} meta={`${e.duration?.from} — ${e.duration?.to}`} last={i === p.workExperience.length - 1} />
              ))
              : <p style={{ color: "#666", fontSize: 13 }}>No experience listed.</p>}
          </div>
        );
      case "Education":
        return (
          <div>
            {/* <SHead>Education</SHead> */}
            {p.education?.length
              ? p.education.map((e, i) => (
                <TimelineItem key={e.id} top={e.degree} sub={e.university} meta={e.year} last={i === p.education.length - 1} />
              ))
              : <p style={{ color: "#666", fontSize: 13 }}>No education listed.</p>}
          </div>
        );
      case "Videos":
        return (
          <div id="Videos">
            {p.videos?.length > 0 ? (
              <>
                {/* <SHead>Videos ({p.videos.length})</SHead> */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10, marginBottom: 24 }}>
                  {p.videos.map((v) => {
                    const isYouTubeVideo = v.url?.includes("youtube.com") || v.url?.includes("youtu.be");
                    const isDriveVideo = v.url?.includes("drive.google.com");
                    const youtubeId = isYouTubeVideo ? getYouTubeId(v.url) : null;
                    const driveId = isDriveVideo ? getDriveId(v.url) : null;
                    
                    return (
                      <div key={v.id} style={{ borderRadius: 4, overflow: "hidden", background: "#000", border: "1px solid #2c2c2c" }}>
                        {playingVideo === v.id && (youtubeId || driveId)
                          ? isYouTubeVideo
                            ? <iframe width="100%" style={{ aspectRatio: "16/9", border: "none", display: "block" }} src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`} allowFullScreen title={v.title} />
                            : <iframe width="100%" style={{ aspectRatio: "16/9", border: "none", display: "block" }} src={`https://drive.google.com/file/d/${driveId}/preview`} allowFullScreen title={v.title} />
                          : <div style={{ aspectRatio: "16/9", position: "relative", cursor: "pointer", background: "#111" }} onClick={() => setPlayingVideo(v.id)}>
                            {youtubeId && <img src={`https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
                            {isDriveVideo && <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#111", color: "#fff", fontSize: 14 }}>Google Drive Video</div>}
                            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.35)" }}>
                              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(245,197,24,0.92)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="#000"><path d="M8 5v14l11-7z" /></svg>
                              </div>
                            </div>
                          </div>}
                        <div style={{ padding: "7px 10px", fontSize: 12, color: "#aaa", background: "#111", fontFamily: "Arial, sans-serif" }}>{v.title}</div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : <p style={{ color: "#666", fontSize: 13 }}>No Videos Added.Please Add Videos to Your Profile.</p>}
          </div>
        );
        case "Photos":
          return(
            <div id="Photos">
            {p.gallery?.length > 0 ? (
              <>
                {/* <SHead>Photos ({p.gallery.length})</SHead> */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 6 }}>
                  {p.gallery.map((g) => (
                    <div key={g.id} style={{ borderRadius: 3, overflow: "hidden", border: "1px solid #2c2c2c" }}>
                      <img src={g.url} alt={g.caption} style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block" }} />
                      {g.caption && <div style={{ padding: "4px 6px", fontSize: 11, color: "#777", background: "#111" }}>{g.caption}</div>}
                    </div>
                  ))}
                </div>
              </>
            ) : <p style={{ color: "#666", fontSize: 13 }}>No Images Added.Please Add Images to Your Profile.</p>}
          </div>
        )

      // case "Availability":
      //   return (
      //     <div>
      //       <SHead>Weekly Schedule</SHead>
      //       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: 8 }}>
      //         {Object.entries(p.availability).map(([day, time]) => (
      //           <div key={day} style={{ background: "#1c1c1c", borderRadius: 4, padding: "10px 14px", border: `1px solid ${time === "Closed" ? "#222" : "rgba(245,197,24,0.22)"}` }}>
      //             <div style={{ fontSize: 11, fontWeight: 700, textTransform: "capitalize", color: time === "Closed" ? "#444" : "#f5c518", letterSpacing: 0.5 }}>{day}</div>
      //             <div style={{ fontSize: 12, color: time === "Closed" ? "#444" : "#ccc", marginTop: 3 }}>{time}</div>
      //           </div>
      //         ))}
      //       </div>
      //     </div>
      //   );
      default: // Overview
        return (
          <div>
            <p className="text-white! font-light text-justify" style={{ color: "#bbb", fontSize: 17, lineHeight: 1.85, margin: "0 0 24px" }}>{p.bio}</p>
            {p.achievements?.length > 0 && (
              <>
                <SHead>Awards & Achievements</SHead>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 8, marginBottom: 24 }}>
                  {p.achievements.map((a) => (
                    <div key={a.id} style={{ background: "#1c1c1c", borderRadius: 4, padding: "12px 14px", border: "1px solid #2c2c2c" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="#f5c518"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                      <div style={{ fontWeight: 700, fontSize: 15, color: "#e5e5e5", marginTop: 6 }}>{a.name}</div>
                      <div style={{ fontSize: 14, color: "#888", marginTop: 2 }}>{a.organization}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
            {p.specialties?.length > 0 && (
              <>
                <SHead>Specialties</SHead>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {p.specialties.map((s, i) => (
                    <span key={i} style={{ padding: "4px 12px", borderRadius: 3, background: "rgba(245,197,24,0.1)", border: "1px solid rgba(245,197,24,0.3)", color: "#f5c518", fontSize: 12, fontWeight: 600 }}>{s}</span>
                  ))}
                </div>
              </>
            )}
            {p.certifications?.length > 0 && (
              <>
                <SHead>Certifications</SHead>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.certifications.map((c, i) => (
                    <span key={i} style={{ padding: "4px 12px", borderRadius: 3, background: "#1c1c1c", border: "1px solid #333", color: "#ccc", fontSize: 12 }}>{c}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        );
    }
  };

  const UserDetails=()=>{
    return(
          <div className="mt-2! flex flex-col gap-3 md:gap-0! md:mt-0! md:flex-row! justify-between" style={{ marginBottom: 14 }}>
            <div className="w-[100%]! md:w-[40%]!">
                <div className="flex items-center">
              <h1 className="dpc-name text-[1.5rem]! md:text-[1.85]!" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.85rem", fontWeight: 400, color: "#fff", letterSpacing: 1.5, lineHeight: 1.05, margin: 0 }}>
                {p.fullName} 
              </h1>
              <button className="bg-transparent! border-none! cursor-pointer! ">
                <Verified className="text-white" size={30}/>
              </button>
            </div>
            
            <div className="-mt-1! md:-mt-2! w-[100%]! md:w-[60%]!" style={{ fontSize: 14, color: "#aaa", marginTop: 6, letterSpacing: 0.4 }}>
              {p.designation}
            </div>
            </div>
            
            {/* Contact */}
            <div className="md:flex gap-4 items-center">
              {[
                { icon: <Mail size={20} className="text-white" />, text: p.email },
                { icon: <PhoneCall size={20} className="text-white" />, text: p.phone },
                !fromShareView&&{ icon: <User2 size={20} className="text-white" />, text: p?.role?.roleName?.slice(0,1)?.toLocaleUpperCase()+p?.role?.roleName.slice(1) }
              ].filter(Boolean).map(({ icon, text }, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 9, fontSize: 12.5, color: "#ccc" }}>
                  {icon}
                  <span className="text-[1rem] text-white font-bold" style={{ wordBreak: "break-all", lineHeight: 1.4 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>)
  }



  useEffect(() => {
    if (activeTab!=="Overview" && sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeTab]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Source+Serif+4:wght@300;400;600&display=swap');
        .dpc*{box-sizing:border-box;}
        .dpc a{text-decoration:none;}
        .dpc-scroll::-webkit-scrollbar{display:none;}
        .dpc-scroll{-ms-overflow-style:none;scrollbar-width:none;}
        .dpc-tab:hover{color:#ddd !important;}
        .dpc-known a,.dpc-known span.lnk{color:#6ba3d6;cursor:pointer;}
        .dpc-known span.lnk:hover{text-decoration:underline;}
        .dpc-rpanel:hover{border-color:#444 !important;}
        @media(max-width:680px){
          // .dpc-top{flex-direction:column !important;}
          .dpc-photo{width:100% !important;height:200px !important;border-radius:3px !important;}
          .dpc-rp-wrap{flex-direction:row !important;width:100% !important;}
          .dpc-rp{flex:1 !important;min-height:80px !important;}
          .dpc-body-grid{grid-template-columns:1fr !important;}
          .dpc-sidebar{display:none;}
          .dpc-name{font-size:2rem !important;}
        }
      `}</style>

      <div className={`relative dpc ${className} ${fromShareView&&"md:pt-[86px]!"}`} style={{ background: "#1a1a1a", color: "#e5e5e5", fontFamily: "'Source Serif 4', Georgia, serif", width: "100%", overflow: "scroll", boxShadow: "0 16px 56px rgba(0,0,0,0.85)" }}>
        {fromShareView&&<div className="md:absolute top-0 w-screen border-gray-200! md:-ml-[8%]! flex h-[100px] justify-center items-center z-50">
            <div className=" pt-1.5! flex items-center justify-center w-[100%]! md:w-[60%]! bg-gradient-to-r from-[#1a1a1a] via-white via-50% to-[#1a1a1a] [background:linear-gradient(to_right,#1a1a1a_0%,white_40%,white_60%,#1a1a1a_100%)]">
                <DNALogo  size={100} className=" w-[30%]!"/>
            </div>
        </div>}
        {/* ══ TOP SECTION ══ */}
        <div style={{ background: "#1a1a1a", padding: "20px 20px 0" }}>

          {/* ── 3-col: photo | video | right panels ── */}
          <div className="dpc-top flex! flex-col! md:flex-row! h-fit! md:h-[55vh]!" style={{ display: "flex", gap: 8, alignItems: "stretch", height: "55vh" }}>

            {/* PHOTO */}
            <img
              className="dpc-photo flex mx-auto! w-[100%]! object-contain! md:object-cover!  rounded-[10px]! md:rounded-0 md:h-full! md:w-[22%]!"
              src={p.profileImage}
              alt={p.fullName}
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face"; }}
              style={{ width: "22%", minWidth: 130, height: "100%", objectFit: "cover", objectPosition: "top", flexShrink: 0, display: "block", borderRadius: "10px" }}
            />

            {
              windowSize.width<786 && UserDetails()
            }

            {/* VIDEO — dominant center, exactly like IMDb */}
            <div 
            className="w-[100%]! flex items-center" 
            style={{ background: "#000", borderRadius: 10, overflow: "hidden", position: "relative", cursor: "pointer" }}
            onClick={() => !playIntro && setPlayIntro(true)}>

              {playIntro && (vid || driveId)
              ? isYouTube 
                ? <iframe
                  ref={iframeRef}
                  width="100%"
                  // height="100%"
                  src={`https://www.youtube.com/embed/${vid}?mute=1`}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                                        className="aspect-video! h-auto! md:aspect-auto! md:h-[100%]! "

/>
                : <iframe
                    width="100%"
                    // height="100%"
                    src={`https://drive.google.com/file/d/${driveId}/preview?autoplay=1`}
                    allow="autoplay"
                    allowFullScreen
                    title="Intro"
                                          className="aspect-video! h-auto! md:aspect-auto! md:h-[100%]! "

                  />
                : <>
                    {(vid || driveId) && (
                      <img 
                        src={isYouTube 
                          ? `https://img.youtube.com/vi/${vid}/maxresdefault.jpg`
                          : "https://via.placeholder.com/800x450/000000/ffffff?text=Google+Drive+Video"
                        } 
                        alt="thumb"
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.55 }} 
                      />
                    )}
                  {/* 3-dot menu top-right like IMDb */}
                  <div style={{ position: "absolute", top: 10, right: 10, display: "flex", gap: 2 }}>
                    {[0, 1, 2].map((i) => <div key={i} style={{ width: 4, height: 4, borderRadius: "50%", background: "#ccc" }} />)}
                  </div>
                  {/* Mute icon bottom-left */}
                  <div style={{ position: "absolute", bottom: 14, left: 14, width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.13)", border: "1px solid rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                      <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                    </svg>
                  </div>
                  {/* Like / heart bottom-right */}
                  <div style={{ position: "absolute", bottom: 14, right: 14, display: "flex", gap: 14, alignItems: "center" }}>
                    <span style={{ fontSize: 13, color: "#ccc", display: "flex", alignItems: "center", gap: 5 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#ccc"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" /></svg>
                      19
                    </span>
                    <span style={{ fontSize: 13, color: "#f5c518", display: "flex", alignItems: "center", gap: 5 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#f5c518"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                      12
                    </span>
                  </div>
                </>
              }
            </div>

            {/* RIGHT PANELS: Videos + Photos stacked vertically */}
            <div className="dpc-rp-wrap hidden! md:block! h-full! gap-[2%]!" style={{ display: "flex", flexDirection: "column", gap: "2%", width: "20%", flexShrink: 0 }}>
             

              {/* Photos */}
              <div 
                className="dpc-rpanel dpc-rp h-[49%]!"
                onClick={() => {
                  setActiveTab("Photos")
                  }
                }
                style={{ flex: 1, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", border: "1px solid #2a2a2a", padding: 14, transition: "border-color 0.2s, background 0.2s", minHeight: 130, overflow: "hidden", position: "relative", background: isPhotoHovered ? "transparent" : "#111" }}
                onMouseEnter={() => setIsPhotoHovered(true)}
                onMouseLeave={() => setIsPhotoHovered(false)}>
                {p.gallery?.[currentPhotoIndex]
                  ? <>
                    <img src={p.gallery[currentPhotoIndex].url} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: isPhotoHovered ? 0.35 : 1 }} />
                    <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: isPhotoHovered ? 1 : 0, transition: "opacity 0.2s" }}>
                        <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                      </svg>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#e5e5e5", letterSpacing: 1, opacity: isPhotoHovered ? 1 : 0, transition: "opacity 0.2s" }}>{photoCount} PHOTOS</div>
                    </div>
                  </>
                  : <>
                    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: isPhotoHovered ? 1 : 0, transition: "opacity 0.2s" }}>
                      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                    </svg>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#e5e5e5", letterSpacing: 1, opacity: isPhotoHovered ? 1 : 0, transition: "opacity 0.2s" }}>{photoCount} PHOTOS</div>
                  </>
                }
              </div>
              {/* Videos */}
              <div className="dpc-rpanel dpc-rp h-[49%]" onClick={() => {
                    setActiveTab("Videos")
                }}
                style={{ flex: 1, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", border: "1px solid #2a2a2a", padding: 14, transition: "border-color 0.2s, background 0.2s", minHeight: 130, overflow: "hidden", position: "relative", background: isPhotoHovered ? "transparent" : "#111" }}
                onMouseEnter={() => setIsVideoHovered(true)}
                onMouseLeave={() => setIsVideoHovered(false)}>
                {p.videos?.length > 0 && (
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none", borderRadius: 6 }}
                    src={p.videos[0]?.url?.includes("youtube.com") || p.videos[0]?.url?.includes("youtu.be") 
                      ? `https://www.youtube.com/embed/${getYouTubeId(p.videos[0].url)}?autoplay=1&mute=1`
                      : p.videos[0]?.url?.includes("drive.google.com")
                      ? `https://drive.google.com/file/d/${getDriveId(p.videos[0].url)}/preview`
                      : ""}
                    allow="autoplay; encrypted-media; fullscreen"
                    allowFullScreen
                    title={p.videos[0]?.title}
                  />
                )}
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: "relative", zIndex: 2, opacity: isVideoHovered ? 1 : 0, transition: "opacity 0.2s" }}>
                  <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#e5e5e5", letterSpacing: 1, position: "relative", zIndex: 2, opacity: isVideoHovered ? 1 : 0, transition: "opacity 0.2s" }}>{videoCount} VIDEOS</div>
              </div>

              
            </div>
          </div>

          {windowSize.width>786&&UserDetails()}

          {/* ── "Known for" row — exact IMDb style ── */}
          {/* <div className="dpc-known" style={{ marginTop: 12, paddingBottom: 10, paddingTop: 4, display: "flex", alignItems: "center", gap: 5, borderBottom: "1px solid #2a2a2a", flexWrap: "wrap", fontSize: 13.5, lineHeight: 1.6 }}>
            <span style={{ color: "#e5e5e5" }}>{p.fullName}</span>
            <span style={{ color: "#aaa" }}>is known for</span>
            {p.specialties?.map((s, i) => (
              <span key={i}>
                <span className="lnk" style={{ color: "#6ba3d6", cursor: "pointer" }}>{s}</span>
                {i < p.specialties.length - 1 && <span style={{ color: "#aaa" }}>,</span>}
              </span>
            ))}
            {p.hospitalName && <span style={{ color: "#aaa" }}>at <span className="lnk" style={{ color: "#6ba3d6" }}>{p.hospitalName}</span></span>}
            <span style={{ color: "#aaa" }}>.</span>
            <span style={{ marginLeft: "auto", color: "#6ba3d6", fontSize: 20, lineHeight: 1, cursor: "pointer", paddingLeft: 6 }}>›</span>
          </div> */}

          {/* ── Tab navigation ── */}
          <div ref={sectionRef} className="dpc-scroll gap-1 overflow-scroll!" style={{ display: "flex", overflowX: "auto", borderBottom: "1px solid #2a2a2a", marginTop: 20 }}>
            <div className="flex">
              {TABS.map((t) => (
              <button key={t} className="dpc-tab" onMouseEnter={() => setActiveTab(t)}
                style={{ padding: "11px 16px", fontSize: 16, fontWeight: activeTab === t ? 700 : 400, color: activeTab === t ? "#fff" : "#999", background: "none", border: "none", borderBottom: activeTab === t ? "3px solid #f5c518" : "3px solid transparent", cursor: "pointer", letterSpacing: 0.3, whiteSpace: "nowrap", transition: "color 0.15s", outline: "none", }}>
                {t}
              </button>
            ))}
            </div>
            
          </div>
        </div>

        {/* ══ BODY ══ */}
        <div className="dpc-body-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24, padding: "22px 20px 28px" }}>

          {/* Main content */}
          <div style={{ minWidth: 0 }}>{renderTab()}</div>

          {/* Sidebar */}
          <div className="dpc-sidebar" style={{ display: "flex", flexDirection: "column", gap: 18 }}>

            

            {/* Stats */}
            {/* <div style={{ background: "#111", borderRadius: 4, padding: 15, border: "1px solid #242424" }}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2.5, color: "#777", marginBottom: 12 }}>Stats</div>
              {[
                ["Patients", p.stats?.patientsTreated?.toLocaleString()],
                ["Surgeries", p.stats?.surgeriesPerformed],
                ["Papers", p.stats?.researchPapers],
                ["Awards", p.stats?.awardsWon],
                ["Years Active", p.totalExperience],
                ["Satisfaction", `${p.stats?.satisfactionRate}%`],
              ].map(([label, val]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: "1px solid #1e1e1e" }}>
                  <span style={{ fontSize: 12, color: "#999" }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#f5c518" }}>{val}</span>
                </div>
              ))}
            </div> */}

            {/* Quick gallery
            {p.gallery?.length > 0 && (
              <div style={{ background: "#111", borderRadius: 4, padding: 15, border: "1px solid #242424" }}>
                <div style={{ fontSize: 15, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2.5, color: "#777", marginBottom: 10 }}>Photos</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3 }}>
                  {p.gallery.slice(0, 6).map((g) => (
                    <img key={g.id} src={g.url} alt="" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: 2, display: "block" }} />
                  ))}
                </div>
                {p.gallery.length > 6 && (
                  <div onClick={() => setActiveTab("Media")} style={{ textAlign: "center", marginTop: 8, fontSize: 11.5, color: "#6ba3d6", cursor: "pointer" }}>
                    +{p.gallery.length - 6} more →
                  </div>
                )}
              </div>
            )} */}

            {/* Languages */}
            {/* {p.languages?.length > 0 && (
              <div style={{ background: "#111", borderRadius: 4, padding: 15, border: "1px solid #242424" }}>
                <div style={{ fontSize: 15, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2.5, color: "#777", marginBottom: 10 }}>Languages</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {p.languages.map((l, i) => (
                    <span key={i} style={{ padding: "3px 10px", borderRadius: 3, background: "#1c1c1c", border: "1px solid #333", color: "#ccc", fontSize: 12 }}>{l}</span>
                  ))}
                </div>
              </div>
            )} */}
          </div>
        </div>

        {/* Footer */}
        <div style={{ background: "#111", borderTop: "1px solid #242424", padding: "9px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 10, color: "#555", letterSpacing: 1.5, textTransform: "uppercase" }}>Doctor Profile</span>
          <div className="flex gap-2">
            {
              bottomSections?.map(sec=>{
                const Icon=sec.icon
                return(
                <div 
                key={sec?.id}
                onClick={()=>sec.onClick()}
                className="flex items-center gap-2 text-[#555] text-sm cursor-pointer"
                >
                  <Icon size={13}/>
                  <p>{sec?.label}</p>
                </div>
              )})
            }
          </div>
        </div>
      </div>
    </>
  );
}
