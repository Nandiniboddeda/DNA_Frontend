import React, { useEffect } from 'react';
// import './testimonials.css';
import { LandingHeader } from './LandingHeader';
import LandingHero from './LandingHero';
// ── 5 doctor section images — replaced with Unsplash URLs (800×600 crop) ──────
const group        = 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop&q=80';
const trust        = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop&q=80';
const leadership   = 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&h=600&fit=crop&q=80';
const meeting      = 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&h=600&fit=crop&q=80';
const doctorsGroup = 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&h=600&fit=crop&q=80';

// ── All other assets remain as original local imports ─────────────────────────
// import bannerShape  from '/src/assets/images/case_banner_background_shape.png';

const Testimonials = () => {
  useEffect(() => {
    const fontAwesome = document.createElement('link');
    fontAwesome.rel = 'stylesheet';
    fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(fontAwesome);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/aos@2.3.1/dist/aos.js';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.AOS) {
        window.AOS.init({
          duration: 1000,
          once: true
        });
      }
    };

    return () => {
      document.head.removeChild(fontAwesome);
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="main-cases-wrapper">
       <LandingHeader />
      {/* Sub Banner Section */}
      <LandingHero pageName={"Testimonials"}/>

      {/* Sub Banner Section */}
      <div className="hero-banner-outer hero-banner-inner position-relative">
        <section className="hero-banner-main position-relative">
          <div className="container">
            <div className="row">
              <div className="col-lg-12 col-md-12 col-sm-12 col-12">
                <div className="hero-banner-info position-relative" data-aos="fade-up">
                  <h1>cases</h1>
                  <div className="breadcrumb-nav">
                    <span>Home </span><i className="fa-solid fa-angles-right" aria-hidden="true"></i><span className="breadcrumb-current"> Cases</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <figure className="hero-banner-figure top_bottom_shape mb-0 position-absolute">
          {/* <img src={bannerShape} alt="" className="img-fluid" /> */}
        </figure>
      </div>

      {/* Case Studies Section */}
      <section className="main-testimonial-area">
        <div className="container">

          <div className="testimonial-main-card">

            {/* Left — Content */}
            <div className="testimonial-content-panel">
              <span className="testimonial-label-tag">Testimonial</span>

              <div className="testimonial-quote-icon">"</div>

              <div className="testimonial-star-rating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#e0160c">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p className="testimonial-message-text">
                "Joining DNA.MBA has been one of the most valuable professional decisions in my career.
                The alliance creates a space where medical professionals collaborate with clarity and integrity.
                The transparent subscription model reflects the ethical foundation DNA stands for. Through this
                platform, I have connected with like-minded leaders who are committed not just to practice
                medicine, but to elevate healthcare standards collectively."
              </p>

              <div className="testimonial-line-divider"></div>

              <div className="testimonial-author-details">
                <span className="author-full-name">Dr. Arjun Reddy</span>
                <span className="author-job-title">MD (Internal Medicine) · Consultant Physician</span>
              </div>

              <div className="testimonial-corner-design"></div>
            </div>

            {/* Right — Image */}
            <div className="testimonial-image-panel">
              <img src={group} alt="Dr. Arjun Reddy" />
              <div className="image-overlay-badge">Consultant Physician</div>
              <div className="image-bottom-accent"></div>
            </div>

          </div>

        </div>
      </section>

      {/* Surgical Specialist Testimonial — image LEFT, content RIGHT */}
      <section className="surgeon-testimonial-area">
        <div className="container">
          <div className="surgeon-testimonial-card">

            {/* Left — Image */}
            <div className="surgeon-image-panel">
              <img src={trust} alt="Dr. Meera Nair" />
              <div className="surgeon-image-badge">Surgical Specialist</div>
              <div className="surgeon-image-accent"></div>
            </div>

            {/* Right — Content */}
            <div className="surgeon-content-panel">
              <div className="surgeon-quote-icon">"</div>

              <span className="surgeon-label-tag">Surgical Specialist Perspective</span>

              <div className="surgeon-star-rating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#e0160c">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p className="surgeon-message-text">
                "DNA.MBA is more than a network; it is a leadership ecosystem. The opportunity to engage with institutions, industry partners, and fellow clinicians within a benchmark-driven framework is truly empowering. Platforms like Health Buzz E-Magazine have given me professional visibility and meaningful engagement beyond my hospital practice."
              </p>

              <div className="surgeon-line-divider"></div>

              <div className="surgeon-author-details">
                <span className="surgeon-full-name">Dr. Meera Nair</span>
                <span className="surgeon-job-title">MS (General Surgery) · Senior Consultant Surgeon</span>
              </div>

              <div className="surgeon-corner-design"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Business Consultancy Section */}
      {/* Hospital Administrator Testimonial — content LEFT, image RIGHT */}
      <section className="hospital-testimonial-area">
        <div className="container">
          <div className="hospital-testimonial-card">

            {/* Left — Content */}
            <div className="hospital-content-panel">
              <div className="hospital-quote-icon">"</div>

              <span className="hospital-label-tag">Hospital Administrator Perspective</span>

              <div className="hospital-star-rating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#e0160c">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p className="hospital-message-text">
                "DNA.MBA strengthens institutional synergy by connecting leadership across multiple specialties. The structured programs, transparent engagement model, and long-term partnership approach make it a future-ready alliance for healthcare excellence."
              </p>

              <div className="hospital-line-divider"></div>

              <div className="hospital-author-details">
                <span className="hospital-full-name">Dr. Anjali Verma</span>
                <span className="hospital-job-title">MBA (Hospital Administration) · Chief Operations Officer</span>
              </div>

              <div className="hospital-corner-design"></div>
            </div>

            {/* Right — Image */}
            <div className="hospital-image-panel">
              <img src={leadership} alt="Dr. Anjali Verma" />
              <div className="hospital-image-badge">Hospital Administrator</div>
              <div className="hospital-image-accent"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Insurance Consultancy Section */}
      {/* Academic & Research Perspective — Image LEFT · Content RIGHT */}
      <section className="surgeon-testimonial-area" style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="surgeon-testimonial-card">

            {/* Left — Image */}
            <div className="surgeon-image-panel">
              <img src={meeting} alt="Dr. Vivek Menon" />
              <div className="surgeon-image-badge">Academic & Research</div>
              <div className="surgeon-image-accent"></div>
            </div>

            {/* Right — Content */}
            <div className="surgeon-content-panel">
              <div className="surgeon-quote-icon">"</div>
              <span className="surgeon-label-tag">Academic & Research Perspective</span>
              <div className="surgeon-star-rating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#e0160c">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="surgeon-message-text">
                "Healthcare progress requires collaboration rooted in ethics. DNA.MBA brings clinicians, academics, and industry leaders together under a framework of excellence and accountability. It is refreshing to be part of an organization where integrity is not just stated, but practiced."
              </p>
              <div className="surgeon-line-divider"></div>
              <div className="surgeon-author-details">
                <span className="surgeon-full-name">Dr. Vivek Menon</span>
                <span className="surgeon-job-title">MD (Community Medicine) · Professor & Public Health Specialist</span>
              </div>
              <div className="surgeon-corner-design"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Institutional Leader Perspective — Content LEFT · Image RIGHT */}
      <section className="hospital-testimonial-area" style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="hospital-testimonial-card">

            {/* Left — Content */}
            <div className="hospital-content-panel">
              <div className="hospital-quote-icon">"</div>
              <span className="hospital-label-tag">Institutional Leader Perspective</span>
              <div className="hospital-star-rating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#e0160c">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="hospital-message-text">
                "What differentiates DNA.MBA is its principle of transparency. The single annual subscription model eliminates uncertainty and allows us to focus entirely on professional growth and collaboration. The alliance fosters ethical leadership and measurable impact—exactly what modern healthcare needs."
              </p>
              <div className="hospital-line-divider"></div>
              <div className="hospital-author-details">
                <span className="hospital-full-name">Dr. Karthik Sharma</span>
                <span className="hospital-job-title">DM (Cardiology) · Medical Director</span>
              </div>
              <div className="hospital-corner-design"></div>
            </div>

            {/* Right — Image */}
            <div className="hospital-image-panel">
              <img src={doctorsGroup} alt="Dr. Karthik Sharma" />
              <div className="hospital-image-badge">Medical Director</div>
              <div className="hospital-image-accent"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
    

    </div>
  );
};

export default Testimonials;