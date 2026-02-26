import { useState, useEffect, useRef, useCallback } from "react";

import networkImage from "../../assets/medical-doctors-network-connected-illustration-design-over-white-34425785.webp"

// const CARDS = [
//   {
//     id: 1,
//     title: "Business Consultancy",
//     desc: "Expert strategies to transform and accelerate your business growth and operations.",
//     img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
//   },
//   {
//     id: 2,
//     title: "Turnaround Consulting",
//     desc: "Transform your organization effectively with proven restructuring methodologies.",
//     img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80",
//   },
//   {
//     id: 3,
//     title: "Bonds & Commodities",
//     desc: "Maximize investment returns with expert financial advisory and market analysis.",
//     img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
//   },
//   {
//     id: 4,
//     title: "Risk Management",
//     desc: "Identify, assess and mitigate business risks with data-driven frameworks.",
//     img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
//   },
//   {
//     id: 5,
//     title: "M&A Advisory",
//     desc: "Navigate mergers and acquisitions with precision, maximizing total deal value.",
//     img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
//   },
//   {
//     id: 6,
//     title: "Strategic Planning",
//     desc: "Long-term vision crafting and roadmap development for sustainable growth.",
//     img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
//   },
// ];

const CARDS=[
    {
      id:1,
      // icon: Stethoscope,
      title: 'Verified Medical Network',
      description: 'Connect with authenticated medical professionals across all specialties and regions',
      // img: 'https://plus.unsplash.com/premium_photo-1683842190248-5530320b8cab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dmVyaWZpZWR8ZW58MHx8MHx8fDA%3D'
      img:networkImage
    },
    {id:2,
      // icon: Users,
      title: 'Chapter-Based Collaboration',
      description: 'Join structured chapters for focused networking and professional growth',
      img: 'https://media.istockphoto.com/id/925875142/photo/pictogram-teamwork-with-question-books-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=yp8uAaMpA7UvOsRuLoKDUmnvAMEg4CSESHGRTcD7x94='
    },
    {id:3,
      // icon: MessageCircle,
      title: 'Secure Doctor Messaging',
      description: 'Private, HIPAA-compliant communication platform for medical consultations',
      img: 'https://plus.unsplash.com/premium_photo-1677093905869-6ba35fab7b61?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {id:4,
      // icon: FileText,
      title: 'Referral Management',
      description: 'Streamlined patient referral system with tracking and status updates',
      img: 'https://plus.unsplash.com/premium_photo-1728666382376-d69421608b82?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVmZXJyYWx8ZW58MHx8MHx8fDA%3D'
    },
    {id:5,
      // icon: Video,
      title: 'Medical Webinars & Events',
      description: 'Exclusive access to CME-accredited webinars and medical conferences',
      img: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {id:6,
      // icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive insights on network growth and collaboration metrics',
      img: 'https://media.istockphoto.com/id/2237998182/photo/abstract-data-chart.jpg?s=1024x1024&w=is&k=20&c=3ow31nYX_Wx5nFfwp90uljY61VEIwOgv_h8Tyu3HcLo='
    }
  ];

const GAP = 24;

export default function ServiceCards({ useReveal }) {
  const [hovered, setHovered]   = useState(null);
  const [current, setCurrent]   = useState(0);
  const [paused, setPaused]     = useState(false);

  const trackRef    = useRef(null);
  const sectionRef  = useRef(null);
  const autoRef     = useRef(null);
  const revealedRef = useRef(false);
  const total       = CARDS.length;

  /* ─── helper: get card pixel width from DOM ─── */
  const getCardWidth = useCallback(() => {
    const card = trackRef.current?.querySelector(".cs-card-item");
    return card ? card.offsetWidth : 300;
  }, []);

  /* ─── smooth-scroll track to index ─── */
  const scrollTo = useCallback((idx) => {
    if (!trackRef.current) return;
    const cardW = getCardWidth();
    trackRef.current.scrollTo({ left: idx * (cardW + GAP), behavior: "smooth" });
  }, [getCardWidth]);

  /* ─── navigate (wraps around) ─── */
  const goTo = useCallback((rawIdx) => {
    const idx = ((rawIdx % total) + total) % total;
    setCurrent(idx);
    scrollTo(idx);
  }, [total, scrollTo]);

  /* ─── auto-scroll every 3 s ─── */
  const startAuto = useCallback(() => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % total;
        scrollTo(next);
        return next;
      });
    }, 3000);
  }, [total, scrollTo]);

  useEffect(() => {
    startAuto();
    return () => clearInterval(autoRef.current);
  }, [startAuto]);

  useEffect(() => {
    if (paused) clearInterval(autoRef.current);
    else startAuto();
  }, [paused, startAuto]);

  /* ─── sync dot when user drags / swipes ─── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let t;
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const cardW = getCardWidth();
        const idx   = Math.round(track.scrollLeft / (cardW + GAP));
        setCurrent(Math.min(idx, total - 1));
      }, 80);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => { track.removeEventListener("scroll", onScroll); clearTimeout(t); };
  }, [getCardWidth, total]);

  /* ─── entrance reveal ─── */
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          e.target.querySelectorAll(".cs-card-item").forEach((el, i) => {
            setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, i * 140);
          });
          e.target.querySelectorAll(".cs-reveal").forEach((el) => el.classList.add("cs-in"));
        }
      });
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  /* ─── arrow button base style ─── */
  const arrowBase = {
    position: "absolute",
    top: "calc(50% - 18px)",          // vertically centred inside card area (above dot strip)
    transform: "translateY(-50%)",
    zIndex: 30,
    width: 50, height: 50,
    borderRadius: "50%",
    border: "2px solid rgba(200,0,0,0.45)",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(8px)",
    color: "#aa0000",
    fontSize: "1.2rem",
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 4px 18px rgba(0,0,0,0.15)",
    transition: "all 0.28s ease",
  };

  const arrowHoverIn = (e) => {
    Object.assign(e.currentTarget.style, {
      background: "linear-gradient(135deg,#ff0000,#1a0000)",
      color: "#fff", borderColor: "transparent",
      transform: "translateY(-50%) scale(1.1)",
    });
  };
  const arrowHoverOut = (e) => {
    Object.assign(e.currentTarget.style, {
      background: "rgba(255,255,255,0.95)",
      color: "#aa0000", borderColor: "rgba(200,0,0,0.45)",
      transform: "translateY(-50%) scale(1)",
    });
  };

  return (
    <section
      id="cs-services"
      className="cs-section"
      ref={sectionRef}
      style={{ background: "#f7f5f5", position: "relative", overflow: "hidden" }}
    >
      {/* watermark */}
      <div style={{
        position: "absolute",
        fontFamily: "var(--font-heading,serif)",
        fontSize: "clamp(100px,14vw,180px)", fontWeight: 800,
        color: "rgba(200,0,0,0.04)", top: 0, left: "50%",
        transform: "translateX(-50%)", pointerEvents: "none",
        whiteSpace: "nowrap", lineHeight: 1,
      }}>03</div>

      <div className="cs-container">

        {/* ── section header ── */}
        <div className="cs-reveal" style={{ textAlign: "center", marginBottom: 52 }}>
          <span style={{
            display: "block", fontSize: "0.78rem", fontWeight: 700,
            letterSpacing: "0.12em", textTransform: "uppercase",
            color: "#cc0000", marginBottom: 10,
          }}>Our Latest Features</span>
          <h2 style={{
            fontFamily: "var(--font-heading,serif)",
            fontSize: "clamp(1.75rem,3.2vw,2.6rem)",
            fontWeight: 800, lineHeight: 1.15, color: "#0a0a0a", margin: 0,
          }}>What We Are Offering</h2>
        </div>

        {/* ── carousel wrapper (arrows are absolute children of this) ── */}
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >

          {/* LEFT arrow — sits just outside the track */}
          <button
            aria-label="Previous"
            style={{ ...arrowBase, left: -28 }}
            onClick={() => goTo(current - 1)}
            onMouseEnter={arrowHoverIn}
            onMouseLeave={arrowHoverOut}
          >←</button>

          {/* RIGHT arrow */}
          <button
            aria-label="Next"
            style={{ ...arrowBase, right: -28 }}
            onClick={() => goTo(current + 1)}
            onMouseEnter={arrowHoverIn}
            onMouseLeave={arrowHoverOut}
          >→</button>

          {/* fade masks on left / right edges */}
          <div style={{
            position: "absolute", left: 0, top: 0, bottom: 0,
            width: 40, 
            zIndex: 20, pointerEvents: "none",
          }}/>
          <div style={{
            position: "absolute", right: 0, top: 0, bottom: 0,
            width: 40,
            zIndex: 20, pointerEvents: "none",
          }}/>

          {/* ── scrollable track ── */}
          <div
            ref={trackRef}
            className="cs-track"
            style={{
              display: "flex",
              gap: GAP,
              overflowX: "scroll",
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              paddingBottom: 36,
              paddingTop: 10,
              paddingLeft: 2,
              paddingRight: 2,
              WebkitOverflowScrolling: "touch",
            }}
          >
            {CARDS.map((card) => {
              const isHov = hovered === card.id;
              return (
                <div
                  key={card.id}
                  className="cs-card-item"
                  onMouseEnter={() => setHovered(card.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    position: "relative",
                    minWidth: "calc((100% - 48px) / 3)",   // show 3 at a time
                    height: 500,
                    borderRadius: 16,
                    overflow: "hidden",
                    cursor: "pointer",
                    flexShrink: 0,
                    scrollSnapAlign: "start",
                    opacity: 0,
                    /* entrance animation; hover lift overrides via condition below */
                    transform: isHov ? "translateY(-20px)" : "translateY(60px)",
                    transition:
                      "opacity 0.5s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s ease",
                    boxShadow: isHov
                      ? "0 24px 60px rgba(160,0,0,0.28)"
                      : "0 6px 26px rgba(0,0,0,0.16)",
                  }}
                >
                  {/* bg image */}
                  <img src={card.img} alt={card.title} style={{
                    position: "absolute", inset: 0,
                    width: "100%", height: "100%", objectFit: "cover",
                    // filter: isHov
                    //   ? "grayscale(10%) sepia(0.35) hue-rotate(330deg) saturate(0.5) brightness(0.58)"
                    //   : "grayscale(100%)",
                    transition: "filter 0.5s ease",
                  }}/>

                  {/* soft red overlay */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(160deg,rgba(155,0,0,0.28) 0%,rgba(40,0,0,0.48) 100%)",
                    opacity: isHov ? 1 : 0,
                    transition: "opacity 0.5s ease",
                  }}/>

                  {/* content panel — inset, not full-width */}
                  <div style={{
                    position: "absolute",
                    left: 10, right: 10,
                    bottom: isHov ? 10 : 0,
                    top: isHov ? "30%" : "56%",
                    background: "linear-gradient(135deg,rgba(165,0,0,0.7) 0%,rgba(18,0,0,0.96) 100%)",
                    borderRadius: 20,
                    overflow: "hidden",
                    transition: "top 0.5s cubic-bezier(0.34,1.1,0.64,1), bottom 0.4s ease",
                  }}>
                    {/* diamond texture */}
                    <div style={{
                      position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none",
                      backgroundImage:
                        "repeating-linear-gradient(45deg,rgba(255,255,255,0.04) 0px,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 22px)," +
                        "repeating-linear-gradient(-45deg,rgba(255,255,255,0.04) 0px,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 22px)",
                    }}/>

                    <div style={{
                      position: "relative", zIndex: 1,
                      padding: "22px", height: "100%",
                      display: "flex", flexDirection: "column", gap: 12,
                    }}>
                      <h3 style={{
                        fontFamily: "var(--font-heading,serif)",
                        fontSize: "1.3rem", fontWeight: 700,
                        color: "#fff", lineHeight: 1.2,
                      }}>{card.title}</h3>

                      <p style={{
                        fontSize: "0.85rem",
                        color: "rgba(255,255,255,0.78)",
                        lineHeight: 1.65, fontWeight: 300,
                      }}>{card.description}</p>

                      {/* <button
                        style={{
                          width: 42, height: 42, borderRadius: "50%",
                          border: "1.5px solid rgba(255,255,255,0.38)",
                          background: "transparent", color: "#fff", fontSize: "1.15rem",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          cursor: "pointer", marginTop: "auto",
                          transition: "background 0.25s, transform 0.25s",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background="rgba(255,255,255,0.16)"; e.currentTarget.style.transform="scale(1.1)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background="transparent"; e.currentTarget.style.transform="scale(1)"; }}
                      >›</button> */}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── dot indicators ── */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 6 }}>
          {CARDS.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} style={{
              width: i === current ? 30 : 8, height: 8,
              borderRadius: 4, border: "none", padding: 0, cursor: "pointer",
              background: i === current
                ? "linear-gradient(135deg,#ff0000,#6a0000)"
                : "rgba(200,0,0,0.18)",
              transition: "width 0.35s ease, background 0.3s ease",
            }}/>
          ))}
        </div>

      </div>

      {/* hide scrollbar + responsive breakpoints */}
      <style>{`
        .cs-track::-webkit-scrollbar { display: none; }

        /* once entrance reveal fires, respect hover lift */
        #cs-services .cs-card-item[style*="opacity: 1"] {
          transform: translateY(0) !important;
        }

        @media (max-width: 900px) {
          #cs-services .cs-card-item {
            min-width: calc((100% - 24px) / 2) !important;
            height: 440px !important;
          }
        }
        @media (max-width: 580px) {
          #cs-services .cs-card-item {
            min-width: 100% !important;
            height: 400px !important;
          }
          #cs-services [aria-label="Previous"] { left: -16px !important; }
          #cs-services [aria-label="Next"]     { right: -16px !important; }
        }
      `}</style>
    </section>
  );
}
