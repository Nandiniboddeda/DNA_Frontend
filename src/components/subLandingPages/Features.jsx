import { useEffect, useRef } from 'react';
import './Features.css';
import Footer from '../../consulting-section/components/Footer';
import { LandingHeader } from './LandingHeader';
import LandingHero from './LandingHero';

const FEATURES = [
  {
    id: '01',
    tag: 'Medical Network',
    title: 'Verified Medical Network',
    description:
      'Connect with authenticated medical professionals across all specialties and regions — a trusted global community at your fingertips.',
    checks: ['Verified credentials', 'All specialties covered', 'Global reach', 'Peer recommendations'],
    badge: 'Verified',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80',
    reverse: false,
  },
  {
    id: '02',
    tag: 'Collaboration',
    title: 'Chapter-Based Collaboration',
    description:
      'Join structured chapters for focused networking and professional growth — a community organized around your specialty and interests.',
    checks: ['Regional chapters', 'Specialty groups', 'Mentorship programs', 'Knowledge exchange'],
    badge: 'Community',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=900&q=80',
    reverse: true,
  },
  {
    id: '03',
    tag: 'Secure Messaging',
    title: 'Secure Doctor Messaging',
    description:
      'A private, HIPAA-compliant communication platform built for sensitive medical consultations and seamless collaboration between professionals.',
    checks: ['End-to-end encryption', 'HIPAA compliant', 'Secure file sharing', 'Video consultations'],
    badge: 'HIPAA Compliant',
    image: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=900&q=80',
    reverse: false,
  },
  {
    id: '04',
    tag: 'Referral System',
    title: 'Referral Management',
    description:
      'Streamlined patient referral system with real-time tracking and status updates — reducing delays and improving patient outcomes.',
    checks: ['Real-time tracking', 'Status updates', 'Referral history', 'Automated alerts'],
    badge: 'Real-time',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=80',
    reverse: true,
  },
  {
    id: '05',
    tag: 'Education',
    title: 'Medical Webinars & Events',
    description:
      'Exclusive access to CME-accredited webinars and medical conferences — stay sharp, earn credits, and connect with thought leaders.',
    checks: ['CME accredited', 'Live & on-demand', 'Expert speakers', 'Networking sessions'],
    badge: 'CME Accredited',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80',
    reverse: false,
  },
  {
    id: '06',
    tag: 'Insights',
    title: 'Analytics Dashboard',
    description:
      'Comprehensive insights on network growth and collaboration metrics — understand your impact and optimize your professional presence.',
    checks: ['Growth analytics', 'Engagement metrics', 'Collaboration reports', 'Custom dashboards'],
    badge: 'Insights',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80',
    reverse: true,
  },
];

/* ---------- Scroll-reveal hook ---------- */
function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If already in viewport on mount → show immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('show');
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return ref;
}

/* ---------- FeatureRow ---------- */
function FeatureRow({ feature }) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`feature-row anim${feature.reverse ? ' rev' : ''}`}
    >
      {/* Visual */}
      <div className="f-visual">
        <div className="visual-card">
          <img src={feature.image} alt={feature.title} loading="lazy" />
          <div className="card-overlay" />
          <span className="num-water">{feature.id}</span>
        </div>
        <span className="v-badge">{feature.badge}</span>
      </div>

      {/* Body */}
      <div className="f-body">
        <span className="num-ghost">{feature.id}</span>
        <div className="f-tag">
          <span className="tag-line" />
          {feature.tag}
        </div>
        <h2>{feature.title}</h2>
        <p>{feature.description}</p>
        <ul className="checklist">
          {feature.checks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Main Component ---------- */
export default function Features() {
  return (
    <div className="features-page">
        <LandingHeader />
      {/* ── Hero ── */}
      <LandingHero pageName={"Features"}/>
      {/* ── Intro Strip ── */}
      <div className="intro-strip">
        <p>Everything your medical network needs — built for professionals who demand excellence.</p>
      </div>

      {/* ── Feature Rows ── */}
      <main className="features-main">
        <div className="container">
          {FEATURES.map((feature) => (
            <FeatureRow key={feature.id} feature={feature} />
          ))}
        </div>
      </main>
          <Footer />

    </div>
  );
}