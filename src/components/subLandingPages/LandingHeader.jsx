import { useState, useEffect } from 'react';
import dnaLogo from '../../assets/dnalogo.png';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Login from '../Login';
import Register from '../Register';
import "./LandingHeader.css"
// import { Squash as Hamburger } from 'hamburger-react'



export function LandingHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const[searchParams,setSearchParams]=useSearchParams()

  const { user, login, register } = useAuth();

  const handleLogin = () => {
    setIsMenuOpen(false);
    setShowLoginForm(true);
  };

  const handleRegister = () => {
    setIsMenuOpen(false);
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
      } else {
        console.log('Calling login function...');
        await login(credentials);
        handleCloseLogin();
        handleCloseRegister();
        navigate("/dashboard");
      }
    } catch (error) {
      console.error('Login/Registration error:', error);
      throw error;
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleOutside = (e) => {
      if (!e.target.closest('.navbar')) setIsMenuOpen(false);
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, [isMenuOpen]);

  useEffect(()=>{
       setShowLoginForm(searchParams.get("isLogin"))
       setShowRegisterForm(searchParams.get(""))
      },[searchParams])

  return (
    <header className={`navbar ${scrollY > 50 ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-brand">
          <div className="logo">
            <Link to="/landing">
              <img src={dnaLogo} alt="DNA Logo" className="logo-image" />
            </Link>
          </div>
        </div>

        <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/features" className="nav-link" onClick={() => setIsMenuOpen(false)}>Features</Link>
          <Link to="/memberShip" className="nav-link" onClick={() => setIsMenuOpen(false)}>Membership</Link>
          <Link to="/testimonials" className="nav-link" onClick={() => setIsMenuOpen(false)}>Testimonials</Link>
          <Link to="/blogs" className="nav-link" onClick={() => setIsMenuOpen(false)}>Blogs</Link>

          {/* Mobile-only action buttons inside the dropdown */}
          <div className="nav-actions-mobile">
            <button className="btn btn-secondary" onClick={handleLogin}>Login</button>
            <button className="btn btn-primary" onClick={handleRegister}>Join Now</button>
          </div>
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
  );
}
