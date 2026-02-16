import React, { useEffect, useState } from 'react';
import DNA_logo_copy from '../assets/DNA logo copy.jpg-Photoroom.png';
import medicalDoctorsNetwork from '../assets/medical-doctors-network-connected-illustration-design-over-white-34425785.webp';
import medicalBanner from '../assets/medical-banner-with-doctor-working-laptop_23-2149611211.avif';
import './LandingPage.css';
import { useAuth } from '../context/AuthContext';
import Login from './Login';
import Register from './Register';
import { useNavigate, useSearchParams } from 'react-router-dom';

const LandingPage = () => {


  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);

      const { user, login, register } = useAuth();
      
      const navigate=useNavigate()

      const [searchParams,setSearchParams]=useSearchParams()

  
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
            }
            handleCloseLogin();
            handleCloseRegister();
            navigate("/dashboard")
        } catch (error) {
            console.error('Login/Registration error:', error);
            // Error is handled by the AuthContext with toast notifications
        }
    };

   const dnaFeatures = [
    {
        id: 1,
        icon: '🤝',
        title: 'Professional Network',
        desc: 'Connect with verified medical professionals across multiple specialties'
    },
    {
        id: 2,
        icon: '📚',
        title: 'Knowledge Sharing',
        desc: 'Share research papers, case studies, and real-world clinical insights'
    },
    {
        id: 3,
        icon: '🩺',
        title: 'Expert Consultations',
        desc: 'Seek second opinions and collaborate with experienced specialists'
    },
    {
        id: 4,
        icon: '💬',
        title: 'Doctor-to-Doctor Messaging',
        desc: 'Private and professional communication between verified doctors'
    },
    {
        id: 5,
        icon: '🎓',
        title: 'Continuous Medical Learning',
        desc: 'Access discussions, webinars, and updates on latest medical practices'
    },
    {
        id: 6,
        icon: '🗂️',
        title: 'Exclusive Doctor Events & Webinars',
        desc: 'Participate in curated medical events and professional webinars.'
    }
];

useEffect(()=>{
  if(searchParams.get("isLogin")) setShowLoginForm(true)
},[searchParams])


    return (
        <div>

            {/* Header */}
            <header className="header">
                <div className="nav-container">
                    <div className="logo-section">
                        <img src={DNA_logo_copy} alt="DNA Logo" className="logo-img" />
                        <div className="logo-text">Doctors Network Alliance</div>
                    </div>
                    <div className="nav-buttons">
                        <button className="btn btn-login" onClick={handleLogin}>Login</button>
                        <button className="btn btn-register" onClick={handleRegister}>Register</button>
                    </div>
                </div>
            </header>

            <main className="landing-container">
          <div className="landing-main-content">

            <section className="hero-wrapper">
              <div className="hero-card">
                <h1 className="hero-title">
                  Transforming Healthcare Collaboration
                </h1>

                <p className="hero-subtitle">
                  Join thousands of medical professionals building stronger networks,
                  sharing knowledge, and improving patient outcomes together.
                </p>

                <button className="hero-btn">
                  Join Our Network Today
                </button>
              </div>
            </section>


            {/* About DNA */}
            <section className="about-dna-section">
              <div className="about-container">
                <div className="about-header">
                  <h2 className="about-title">
                    <span className="title-highlight">About</span> DNA
                  </h2>
                  <div className="title-decoration"></div>
                </div>

                <div className="about-content">
                  <div className="about-left">
                    <div className="about-card">
                      <div className="card-icon">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                          <circle cx="9" cy="7" r="4"></circle>
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                      </div>
                      <h3>Doctors Network Alliance</h3>
                      <p>
                        A dedicated professional platform designed exclusively for doctors to collaborate, connect, and grow together.
                      </p>
                    </div>
                  </div>

                  <div className="about-right">
                    <div className="image-showcase">
                      <div className="main-image">
                        <img
                          src={medicalDoctorsNetwork}
                          alt="Doctors network collaboration"
                        />

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Why DNA */}
            <section className="why-dna-section">
              <div className="why-container">
                <div className="why-header">
                  <h2 className="why-title">
                    Why <span className="title-highlight">DNA</span>?
                  </h2>
                  <div className="title-decoration"></div>
                </div>

                <div className="why-content">
                  <div className="why-left">
                    <div className="image-showcase">
                      <div className="main-image">
                        <img
                          src={medicalBanner}
                          alt="Doctor working with laptop"
                        />

                      </div>
                    </div>
                  </div>

                  <div className="why-right">
                    <div className="benefits-list">
                      <div className="benefit-item">
                        <div className="benefit-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="8.5" cy="7" r="4"></circle>
                            <line x1="20" y1="8" x2="20" y2="14"></line>
                            <line x1="23" y1="11" x2="17" y2="11"></line>
                          </svg>
                        </div>
                        <div className="benefit-text">
                          <h4>Connect with verified doctors</h4>
                          <p>Across specialties and regions</p>
                        </div>
                      </div>

                      <div className="benefit-item">
                        <div className="benefit-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                          </svg>
                        </div>
                        <div className="benefit-text">
                          <h4>Exclusive medical events</h4>
                          <p>Webinars and expert sessions</p>
                        </div>
                      </div>

                      <div className="benefit-item">
                        <div className="benefit-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                          </svg>
                        </div>
                        <div className="benefit-text">
                          <h4>Secure collaboration</h4>
                          <p>Clinical discussions and insights</p>
                        </div>
                      </div>

                      <div className="benefit-item">
                        <div className="benefit-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="1" x2="12" y2="23"></line>
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                          </svg>
                        </div>
                        <div className="benefit-text">
                          <h4>Grow your career</h4>
                          <p>Expand professional network</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>



            {/* Subscription Plans */}
            <section className="plans-section">
              <h2 className="section-title">Subscription Plans</h2>
              <div className="plans-grid">

                <div className="plan-card">
                  <h3>Basic</h3>
                  <p className="price">₹499 / month</p>
                  <p>Access to network & basic referrals</p>
                  <button className="btn btn-register">Choose Plan</button>
                </div>

                <div className="plan-card featured">
                  <h3>Premium</h3>
                  <p className="price">₹699 / month</p>
                  <p>Advanced referrals & analytics access</p>
                  <button className="btn btn-register">Choose Plan</button>
                </div>

                <div className="plan-card">
                  <h3>Golden</h3>
                  <p className="price">₹899 / month</p>
                  <p>All features + priority support</p>
                  <button className="btn btn-register">Choose Plan</button>
                </div>

              </div>
            </section>

            {/* Features of DNA */}
            <section className="features-section">
              <h2 className="features-title">Features of DNA</h2>
              <div className="features-grid">
                {dnaFeatures.map(f => (
                  <div key={f.id} className="feature-card">
                    <div className="feature-icon">{f.icon}</div>
                    <h3 className="feature-title">{f.title}</h3>
                    <p className="feature-description">{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>

          </div>
          <div>
            {showRegisterForm && (
              <Register
                onClose={handleCloseRegister}
                onLogin={handleLogin}
                onLoginSuccess={handleLoginSuccess}
              />
            )}

            {showLoginForm && (
              <Login
                onClose={handleCloseLogin}
                onRegister={handleRegister}
                onLoginSuccess={handleLoginSuccess}
              />
            )}
          </div>
        </main>
      </div>
    );
};

export default LandingPage;
