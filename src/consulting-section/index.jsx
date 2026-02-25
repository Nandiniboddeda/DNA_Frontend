/**
 * consulting-section/index.jsx
 * ─────────────────────────────
 * DROP-IN consulting landing page with red→black theme.
 *
 * USAGE — two steps:
 *
 *  1. Import the CSS once in your project root (e.g. main.jsx / index.css):
 *       import './consulting-section/tokens.css'
 *
 *  2. Render anywhere:
 *       import ConsultingLanding from './consulting-section'
 *       <ConsultingLanding />
 *
 * That's it. No extra dependencies beyond React.
 */

import { useEffect, useCallback } from "react";
import "./tokens.css";

import Navbar       from "./components/Navbar";
import Hero         from "./components/Hero";
import About        from "./components/About";
import ServiceCards from "./components/ServiceCards";
import WhyChooseUs  from "./components/WhyChooseUs";
import CaseStudies  from "./components/CaseStudies";
import Team         from "./components/Team";
import FAQ          from "./components/FAQ";
import Contact      from "./components/Contact";
import Testimonials from "./components/Testimonials";
import Footer       from "./components/Footer";

export default function ConsultingLanding() {
  /**
   * Shared IntersectionObserver helper.
   * Pass a container element; any child with class
   * cs-reveal / cs-reveal-left / cs-reveal-right gets animated in.
   */
  const useReveal = useCallback((el) => {
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(".cs-reveal, .cs-reveal-left, .cs-reveal-right")
              .forEach((node) => node.classList.add("cs-in"));
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    // Return cleanup — caller can use in useEffect return
    return () => observer.disconnect();
  }, []);

  // Kick off reveal for any section that doesn't self-register
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".cs-reveal, .cs-reveal-left, .cs-reveal-right")
                     .forEach(n => n.classList.add("cs-in"));
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".cs-reveal, .cs-reveal-left, .cs-reveal-right")
            .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="cs-root">
      {/* <Navbar /> */}
      <main>
        <Hero />
        <About        useReveal={useReveal} />
        <ServiceCards useReveal={useReveal} />
        <WhyChooseUs  useReveal={useReveal} />
        <CaseStudies  useReveal={useReveal} />
        {/* <Team         useReveal={useReveal} /> */}
        <FAQ          useReveal={useReveal} />
        <Contact      useReveal={useReveal} />
        <Testimonials useReveal={useReveal} />
      </main>
      <Footer />
    </div>
  );
}
