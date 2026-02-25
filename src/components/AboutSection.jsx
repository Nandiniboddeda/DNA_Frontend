import React, { useEffect, useRef } from 'react';
import './AboutSection.css';

// Import your images here – replace with your actual paths
import aboutImg1 from '../assets/about-img1.png';
// import aboutImg2 from '../assets/about-img2.png';

const AboutSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const animatedElements = section.querySelectorAll(
      '.slide-from-left, .scale-in, .pop-in, .grow-bar'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        root: null,
        threshold: 0.15,
      }
    );

    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section className="about-section" ref={sectionRef}>
      <div className="about-container">
        {/* ── Left: Images ── */}
        <div className="about-images">
          <img
            src={aboutImg1}
            alt="Business meeting"
            className="about-img-top scale-in"
          />
          <img
            src={aboutImg1}
            alt="Team collaboration"
            className="about-img-bottom scale-in"
            style={{ transitionDelay: '0.3s', filter: 'grayscale(100%)' }}
          />
          <div className="experience-badge pop-in">
            <span>+25 Years</span>
            <small>Of Experience</small>
          </div>
          <div className="about-progress-bar grow-bar" />
        </div>

        {/* ── Right: Content ── */}
        <div className="about-content">
          <p className="about-subtitle slide-from-left slide-delay-1">
            About Our Company
          </p>

          <h2 className="about-title slide-from-left slide-delay-2">
            Professional And Dedicated
            <br />
            Consulting Services
          </h2>

          <p className="about-description slide-from-left slide-delay-3">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam quis nostrud.
          </p>

          <blockquote className="about-quote slide-from-left slide-delay-4">
            "Above all, we believe that real change is possible and that
            tomorrow doesn't have to be like today"
          </blockquote>

          <p className="about-description slide-from-left slide-delay-5">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum. Sed ut perspiciatis unde omnis iste natus error
            sit voluptatem accusantium doloremque laudantium.
          </p>

          <div className="slide-from-left slide-delay-6" style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            <button className="about-read-more">
              READ MORE <span className="arrow">→</span>
            </button>

            <div className="about-reviews">
              <div className="review-avatars">
                <img
                  src="https://i.pravatar.cc/80?img=12"
                  alt="reviewer"
                />
                <img
                  src="https://i.pravatar.cc/80?img=32"
                  alt="reviewer"
                />
                <img
                  src="https://i.pravatar.cc/80?img=47"
                  alt="reviewer"
                />
              </div>
              <div className="review-info">
                <span className="review-stars">★★★★★</span>
                <span className="review-text">Original reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
