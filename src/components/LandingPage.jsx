import React, { useState, useEffect } from 'react';
import dnaLogo from '../assets/dnalogo.png';
import navbarBackground from '../assets/navbar_background.png';
import heroBackground from '../assets/bg.jpg.jpeg';
import bannerShape from '../assets/banner_background_shape.png';
import womenImage from '../assets/Women.png';
import menImage from '../assets/men.png';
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
import './LandingPage.css';
import { useAuth } from '../context/AuthContext';
import Login from './Login';
import Register from './Register';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Antigravity from '../helpers/Antigravity';
import ServiceCards from './ServiceCards';
import AboutSection from './AboutSection';
import ConsultingLanding from '../consulting-section';
import { LandingHeader } from './subLandingPages/LandingHeader';



const LandingPage = () => {


  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);

  const { user, login, register } = useAuth();

  const navigate = useNavigate()

  const [searchParams, setSearchParams] = useSearchParams()


 
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  const words = ['Connect', 'Collaborate', 'Elevate'];
  const images = [womenImage, menImage];

const handleLogin = () => {
          setShowLoginForm(true);
        };
      
        const handleRegister = () => {
          setShowRegisterForm(true);
        };
      
        const handleCloseRegister = () => {
          setShowRegisterForm(false);
        };
      
        const handleCloseLogin = () => {
          setShowLoginForm(false);
        };
      
      
        const handleLoginSuccess = async (credentials, action = 'login') => {
          console.log('handleLoginSuccess called with:', credentials, action);
          try {
            if (action === 'register') {
              console.log('Calling register function...');
              await register(credentials);
              // Don't automatically log in after registration
              // Just show the login page
            } else {
              console.log('Calling login function...');
              await login(credentials);
              handleCloseLogin();
              handleCloseRegister();
              navigate("/dashboard")
            }
      
          } catch (error) {
            console.error('Login/Registration error:', error);
            // Error is handled by the AuthContext with toast notifications
            // Re-throw error so Register component can handle it properly
            throw error;
          }
        };
        


  // Image rotation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds
    return () => clearInterval(interval);
  }, []);

  // Word scrolling effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2000); // Change word every 2 seconds
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { number: '10,000+', label: 'Verified Doctors', icon: UserCheck },
    { number: '500+', label: 'Active Chapters', icon: Users },
    { number: '50,000+', label: 'Collaborations', icon: Network },
    { number: '99.9%', label: 'Trust Score', icon: Shield }
  ];

  const features = [
    {
      icon: Stethoscope,
      title: 'Verified Medical Network',
      description: 'Connect with authenticated medical professionals across all specialties and regions',
      color: '#dc2626'
    },
    {
      icon: Users,
      title: 'Chapter-Based Collaboration',
      description: 'Join structured chapters for focused networking and professional growth',
      color: '#059669'
    },
    {
      icon: MessageCircle,
      title: 'Secure Doctor Messaging',
      description: 'Private, HIPAA-compliant communication platform for medical consultations',
      color: '#2563eb'
    },
    {
      icon: FileText,
      title: 'Referral Management',
      description: 'Streamlined patient referral system with tracking and status updates',
      color: '#7c3aed'
    },
    {
      icon: Video,
      title: 'Medical Webinars & Events',
      description: 'Exclusive access to CME-accredited webinars and medical conferences',
      color: '#ea580c'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive insights on network growth and collaboration metrics',
      color: '#0891b2'
    }
  ];

  const membershipPlans = [
    {
      name: 'Basic',
      price: '₹20,000',
      period: '/year',
      features: [
        'Profile creation & verification',
        'Basic networking (50 connections)',
        'Chapter membership (1 chapter)',
        'Standard messaging',
        'Monthly newsletter',
        'Basic referral system'
      ],
      highlighted: true,
      color: '#dc2626'
    },
    {
      name: 'Professional',
      price: '₹30,000',
      period: '/year',
      features: [
        'Everything in Basic',
        'Advanced networking (200 connections)',
        'Multiple chapters (3 chapters)',
        'Priority referrals',
        'Webinar access',
        'Basic analytics',
        'CME credits included'
      ],
      highlighted: false,
      color: '#6b7280'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      features: [
        'Everything in Professional',
        'Unlimited connections',
        'Unlimited chapters',
        'Premium referrals',
        'Event hosting access',
        'Advanced analytics',
        'Priority support'
      ],
      highlighted: false,
      color: '#059669'
    }
  ];

  const specialties = [
    { name: 'Cardiology', icon: HeartPulse },
    { name: 'Neurology', icon: Brain },
    { name: 'Pediatrics', icon: Baby },
    { name: 'Orthopedics', icon: Bone },
    { name: 'Oncology', icon: Activity },
    { name: 'Gynecology', icon: Users },
    { name: 'Psychiatry', icon: Brain },
    { name: 'Dermatology', icon: Eye },
    { name: 'Radiology', icon: Radio },
    { name: 'Anesthesiology', icon: Zap },
    { name: 'Pathology', icon: Microscope },
    { name: 'Emergency Medicine', icon: Ambulance }
  ];

  

  return(

    <main >
      
      <LandingHeader />
      <ConsultingLanding />
          </main>
  )

  return (
    <div className="dna-landing">
      {/* Animated Background */}
      {/* <div className="background-animation">
        <div className="floating-medical-icons">
          {[Stethoscope, Heart, Activity, Shield, Users].map((Icon, index) => (
            <div key={index} className="floating-icon" style={{ '--delay': `${index * 0.5}s` }}>
              <Icon size={24} />
            </div>
          ))}
        </div>
      </div> */}

      {/* Navigation Header */}
      <header className={`navbar ${scrollY > 50 ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-brand">
            <div className="logo">
              <img src={dnaLogo} alt="DNA Logo" className="logo-image" />
            </div>
            {/* <span className="brand-tagline">Doctors Network Alliance</span> */}
          </div>

          <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
            <a href="#features" className="nav-link">Features</a>
            <a href="#plans" className="nav-link">Membership</a>
            <a href="#testimonials" className="nav-link">Success Stories</a>
            <a href="#about" className="nav-link">About</a>
          </nav>

          <div className="nav-actions">
            <button className="btn btn-secondary" onClick={handleLogin}>Login</button>
            <button className="btn btn-primary" onClick={handleRegister}>Join Now</button>
          </div>

          <button className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </header>
      {/* ===== Hero Section ===== */}
      <section className="hero">
        <div style={{ width: '100%', height: '400px', position: 'relative' }}>
  <Antigravity
    count={300}
    magnetRadius={6}
    ringRadius={7}
    waveSpeed={0.4}
    waveAmplitude={1}
    particleSize={1.5}
    lerpSpeed={0.05}
    color="#ff2929"
    autoAnimate
    particleVariance={1}
    rotationSpeed={0}
    depthFactor={1}
    pulseSpeed={3}
    particleShape="capsule"
    fieldStrength={10}
/>
</div>
        <div className="hero-background">
          <img
            src={heroBackground}
            alt="Hero Background"
            className="hero-bg-image"
          />

          <div className="hero-overlay"></div>

          <div className="hero-banner-shape">
            <img
              src={bannerShape}
              alt="Banner Shape"
              className="banner-shape-image"
            />
          </div>
        </div>

        <div className="hero-content">

          {/* LEFT CONTENT */}
          <div className="hero-left-content">
            <div className="hero-main-title">
              <h1>A Globally Trusted</h1>
              <h1>Healthcare Alliance</h1>
            </div>

            <div className="hero-scrolling-text">
              <span>Let's</span>
              <div className="scrolling-words">
                {words.map((word, index) => (
                  <span
                    key={index}
                    className={`scrolling-word ${index === currentWordIndex ? "active" : ""
                      }`}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE SLIDER */}
          <div className="hero-right-content">
            <div className="image-slider">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Hero ${index}`}
                  className={`hero-slide-image ${index === currentImageIndex ? "active" : ""
                    }`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>
      <AboutSection />
 {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">
              <Zap size={16} />
              <span>Powerful Features</span>
            </div>
            <h2 className="section-title">
              Everything You Need to
              <span className="gradient-text"> Excel in Medicine</span>
            </h2>
            <p className="section-subtitle">
              Comprehensive tools designed specifically for medical professionals
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card" style={{ '--delay': `${index * 0.1}s` }}>
                <div className="feature-icon" style={{ '--color': feature.color }}>
                  <feature.icon size={28} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-hover">
                  <ArrowRight size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              How DNA
              <span className="gradient-text"> Works for You</span>
            </h2>
            <p className="section-subtitle">
              Get started in three simple steps and transform your medical practice
            </p>
          </div>

          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-icon">
                <UserCheck size={32} />
              </div>
              <h3>Verify & Register</h3>
              <p>Complete our secure medical verification process and create your professional profile</p>
            </div>

            <div className="step-connector"></div>

            <div className="step">
              <div className="step-number">2</div>
              <div className="step-icon">
                <Users size={32} />
              </div>
              <h3>Join Chapters</h3>
              <p>Connect with relevant chapters and start building your professional network</p>
            </div>

            <div className="step-connector"></div>

            <div className="step">
              <div className="step-number">3</div>
              <div className="step-icon">
                <TrendingUp size={32} />
              </div>
              <h3>Collaborate & Grow</h3>
              <p>Share knowledge, refer patients, and advance your medical career</p>
            </div>
          </div>
        </div>
      </section>

      <ServiceCards />

      {/* Membership Plans */}
      <section id="plans" className="pricing-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">
              <Target size={16} />
              <span>Membership Plans</span>
            </div>
            <h2 className="section-title">
              Choose Your Perfect
              <span className="gradient-text"> DNA Plan</span>
            </h2>
            <p className="section-subtitle">
              Flexible pricing designed for medical professionals at every stage
            </p>
          </div>

          <div className="pricing-grid">
            {membershipPlans.map((plan, index) => {
              const ribbonClass = plan.name.toLowerCase() === 'basic' ? 'basic' : 
                               plan.name.toLowerCase() === 'professional' ? 'professional' : 'enterprise';
              const buttonClass = plan.highlighted ? 'primary' : 'secondary';
              
              return (
                <div key={index} className={`pricing-card ${plan.highlighted ? 'featured' : ''}`}>
                  <div className={`price-ribbon ${ribbonClass}`}>
                    <div className="price-ribbon-content">
                      <div className="price-amount">{plan.price}</div>
                      <div className="price-period">{plan.period}</div>
                    </div>
                  </div>

                  <div className="pricing-header">
                    <h3 className="plan-name">{plan.name}</h3>
                  </div>

                  <div className="pricing-features">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="feature-item">
                        <div className="feature-icon">
                          <CheckCircle size={14} />
                        </div>
                        <span className="feature-text">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    className={`pricing-button ${buttonClass}`}
                    // onClick={plan.highlighted ? onRegister : undefined}
                  >
                    {plan.highlighted ? 'Get Started' : 'Launching Soon'}
                    <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      {/* Specialties Showcase */}
      <section className="specialties-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Connect Across All
              <span className="gradient-text"> Medical Specialties</span>
            </h2>
            <p className="section-subtitle">
              Find specialists from every medical field in one unified network
            </p>
          </div>

          <div className="specialties-grid">
            {specialties.map((specialty, index) => {
              const Icon = specialty.icon;
              return (
                <div key={index} className="specialty-card hover-enabled" style={{ '--delay': `${index * 0.05}s` }}>
                  <Icon size={80} />
                  <span>{specialty.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">
                Ready to Transform Your
                <span className="gradient-text"> Medical Practice?</span>
              </h2>
              <p className="cta-subtitle">
                Join thousands of doctors who are already collaborating, 
                referring, and growing together on DNA.
              </p>
              <div className="cta-actions">
                <button className="btn btn-primary btn-large" onClick={handleRegister}>
                  Join DNA Today
                  <ArrowRight size={20} />
                </button>
                <button className="btn btn-outline btn-large" onClick={handleLogin}>
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <div className="footer-brand">
                <div className="logo">
                  <Shield className="logo-icon" size={32} />
                  <span className="logo-text">DNA</span>
                </div>
                <p className="footer-description">
                  Doctors Network Alliance is the premier platform connecting medical professionals worldwide. 
                  Join thousands of verified doctors in advancing healthcare through collaboration.
                </p>
                <div className="footer-social">
                  <a href="#" className="social-link">
                    <Globe size={20} />
                  </a>
                  <a href="#" className="social-link">
                    <MessageCircle size={20} />
                  </a>
                  <a href="#" className="social-link">
                    <Users size={20} />
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">Platform</h4>
              <ul className="footer-links">
                <li><a href="#features">Features</a></li>
                <li><a href="#plans">Membership Plans</a></li>
                <li><a href="#testimonials">Success Stories</a></li>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="#security">Security & Compliance</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">Medical Network</h4>
              <ul className="footer-links">
                <li><a href="#chapters">Chapter Directory</a></li>
                <li><a href="#specialties">Medical Specialties</a></li>
                <li><a href="#referrals">Referral System</a></li>
                <li><a href="#cme">CME Credits</a></li>
                <li><a href="#events">Medical Events</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">Support</h4>
              <ul className="footer-links">
                <li><a href="#help">Help Center</a></li>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
                <li><a href="#cookies">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p>&copy; 2024 Doctors Network Alliance. All rights reserved.</p>
              <div className="footer-bottom-links">
                <span>Trusted by 10,000+ medical professionals worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Login and Register Forms */}
      {showLoginForm && (
        <Login 
          onClose={handleCloseLogin}
          onRegister={handleRegister}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      
      {showRegisterForm && (
        <Register 
          onClose={handleCloseRegister}
          onLoginSuccess={handleLoginSuccess}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
};

export default LandingPage;