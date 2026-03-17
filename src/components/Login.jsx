import React, { useState } from 'react';
import DNA_logo_copy from '../assets/dnalogo12.png';
import './Login.css';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaHospital, FaHandshake, FaTimes } from 'react-icons/fa';
import ForgotPassword from './ForgotPassword';
import { useAppNavigate } from '../helpers/navigateHelper';

const Login = ({ onClose, onRegister, onLoginSuccess }) => {
    const {login} = useAuth();
    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });
    const [loginErrors, setLoginErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const navigate = useAppNavigate();

    const handleLoginInputChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (loginErrors[name]) {
            setLoginErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };


    const validateLogin = () => {
        const errors = {};

        if (!loginData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(loginData.email)) {
            errors.email = 'Email is invalid';
        }

        if (!loginData.password) {
            errors.password = 'Password is required';
        }

        setLoginErrors(errors);
        return Object.keys(errors).length === 0;
    };


    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        if (validateLogin()) {
            setIsLoading(true);
            try {
                console.log("Submitting login:", loginData);
                await login(loginData, 'login');
                navigate("/dashboard");
            } catch (error) {
                setLoginErrors({
                    general: 'Invalid email or password. Please check your credentials.'
                });
            } finally {
                setIsLoading(false);
            }
        }
    };

    const handleForgotPassword = () => {
        setShowForgotPassword(true);
    };

    const handleCloseForgotPassword = () => {
        setShowForgotPassword(false);
    };

    
    const handleCloseLogin = () => {
        setLoginData({
            email: '',
            password: ''
        });
        setLoginErrors({});
        onClose();
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    if (showForgotPassword) {
        return <ForgotPassword onClose={handleCloseForgotPassword} />;
    }

    
    return (
        <div className="login-popup-overlay ">
            <div className="login-popup-form h-[50vh]! lg:h-[90vh]!">
                <div className="login-popup-header">
                    <div className="login-popup-logo">
                        <img src={DNA_logo_copy} alt="Doctors Alliance Network" />
                        <div className="login-popup-title ">
                            <h2>Doctors Alliance Network</h2>
                            <p>Transforming Healthcare Collaboration</p>
                        </div>
                    </div>
                    <a href="https://dev.dna.mba/"> 
                        <button className="login-close-btn" onClick={handleCloseLogin}><FaTimes /></button>
                    </a>
                </div>
                <div className="login-popup-content">
                    <div className="login-popup-left">
                        <div className="login-welcome-section">
                            <h3>Welcome Back</h3>
                            <p>Access your doctor network and connect with healthcare professionals worldwide</p>
                            <div className="login-features-list">
                                <div className="login-feature-item">
                                    <span className="feature-icon"><FaHospital /></span>
                                    <span>Connect with Doctors Network</span>
                                </div>
                                <div className="login-feature-item">
                                    <span className="feature-icon"><FaHandshake /></span>
                                    <span>Share Knowledge & Best Practices</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="login-popup-right overflow-scroll pt-1!">
                        <form onSubmit={handleLoginSubmit} className="login-popup-form-inner">
                            {loginErrors.general && (
                                <div className="general-error">
                                    {loginErrors.general}
                                </div>
                            )}
                            <div className="login-input-group">
                                <label>Email Address</label>
                                <div className="input-email">
                                    <span className="input-icon"><FaEnvelope /></span>
                                    <input
                                        type="email"
                                        name="email"
                                        value={loginData.email}
                                        onChange={handleLoginInputChange}
                                        className={`w-[100%]! ${loginErrors.email ? 'error' : ''}`}
                                        placeholder="Enter your email"
                                    />
                                </div>
                                {loginErrors.email && <span className="error-message">{loginErrors.email}</span>}
                            </div>
                            
                            <div className="login-input-group">
                                <label>Password</label>
                                <div className="input-wrapper-login w-full!">
                                    <span className="input-icon"><FaLock /></span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={loginData.password}
                                        onChange={handleLoginInputChange}
                                        className={`w-[90%] ${loginErrors.password ? 'error' : ''}`}
                                        placeholder="Enter your password"
                                    />
                                    <button 
                                        type="button" 
                                        className="login-password-toggle-btn"
                                        onClick={togglePasswordVisibility}
                                    >
                                        {showPassword ? <FaEye /> : <FaEyeSlash />}
                                    </button>
                                </div>
                                {loginErrors.password && <span className="error-message">{loginErrors.password}</span>}
                            </div>
                            
                            <div className="login-options">
                                {/* <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span className="checkmark"></span>
                                    Remember me
                                </label> */}
                                <a href="#" className="forgot-link" onClick={(e) => { e.preventDefault(); handleForgotPassword(); }}>Forgot Password?</a>
                            </div>
                            
                            <button type="submit" className="login-submit-btn" disabled={isLoading}>
                                {isLoading ? 'Logging in...' : 'Login to Network'}
                            </button>
                            
                            <div className="new-user-link">
                                <p>New to Doctors Alliance Network?<Link to="/register"> <button className="btn-logins" >Register Here</button></Link></p>
                                
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
