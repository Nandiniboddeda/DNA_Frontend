import { useState,useEffect } from 'react';
import dnaLogo from '../../assets/dnalogo.png';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Login from '../Login';
import Register from '../Register';


export function LandingHeader(){
      const [isMenuOpen, setIsMenuOpen] = useState(false);
        const [scrollY, setScrollY] = useState(0);
        const [showRegisterForm, setShowRegisterForm] = useState(false);
          const [showLoginForm, setShowLoginForm] = useState(false);
        
      
          const { user, login, register } = useAuth();
        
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
        

      useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);
    return(
              <header className={`navbar ${scrollY > 50 ? 'scrolled' : ''}`}>
                <div className="nav-container">
                  <div className="nav-brand">
                    <div className="logo">
                     <Link to="/landing"> <img src={dnaLogo} alt="DNA Logo" className="logo-image" /></Link>
                    </div>
                    {/* <span className="brand-tagline">Doctors Network Alliance</span> */}
                  </div>
        
                  <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/features" className="nav-link">Features</Link>
                    <Link to="/memberShip" className="nav-link">Membership</Link>
                    <Link to="/testimonials" className="nav-link">Testimonials</Link>
                    <Link to="/blogs" className="nav-link">Blogs</Link>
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
              </header>
    )
}