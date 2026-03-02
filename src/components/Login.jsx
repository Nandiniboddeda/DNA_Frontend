import React, { useState } from 'react';
import DNA_logo_copy from '../assets/dnalogo12.png';
import './Login.css';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Login = ({ onClose, onRegister, onLoginSuccess }) => {
    const {login, forgotPassword, verifyOTP, resetPassword } = useAuth();
    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });
    const [forgotPasswordData, setForgotPasswordData] = useState({
        email: ''
    });
    const [otpData, setOtpData] = useState({
        otp: ''
    });
    const [resetPasswordData, setResetPasswordData] = useState({
        newPassword: '',
        confirmPassword: ''
    });
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [showResetPassword, setShowResetPassword] = useState(false);
    const [loginErrors, setLoginErrors] = useState({});
    const [otpErrors, setOtpErrors] = useState({});
    const [resetPasswordErrors, setResetPasswordErrors] = useState({});
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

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

    const handleForgotPasswordInputChange = (e) => {
        const { name, value } = e.target;
        setForgotPasswordData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleOtpInputChange = (e) => {
        const { name, value } = e.target;
        setOtpData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (otpErrors[name]) {
            setOtpErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleResetPasswordInputChange = (e) => {
        const { name, value } = e.target;
        setResetPasswordData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (resetPasswordErrors[name]) {
            setResetPasswordErrors(prev => ({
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

    const validateForgotPassword = () => {
        const errors = {};
        if (!forgotPasswordData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(forgotPasswordData.email)) {
            errors.email = 'Email is invalid';
        }
        return Object.keys(errors).length === 0;
    };

    const validateOtp = () => {
        const errors = {};
        if (!otpData.otp.trim()) {
            errors.otp = 'OTP is required';
        } else if (!/^\d{6}$/.test(otpData.otp)) {
            errors.otp = 'OTP must be 6 digits';
        }
        setOtpErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const validateResetPassword = () => {
        const errors = {};
        if (!resetPasswordData.newPassword.trim()) {
            errors.newPassword = 'New password is required';
        } else if (resetPasswordData.newPassword.length < 6) {
            errors.newPassword = 'Password must be at least 6 characters';
        }

        if (!resetPasswordData.confirmPassword.trim()) {
            errors.confirmPassword = 'Confirm password is required';
        } else if (resetPasswordData.newPassword !== resetPasswordData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        setResetPasswordErrors(errors);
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
        setForgotPasswordData({ email: '' });
        setShowOtpInput(false);
        setShowResetPassword(false);
        setOtpData({ otp: '' });
        setResetPasswordData({ newPassword: '', confirmPassword: '' });
        setOtpErrors({});
        setResetPasswordErrors({});
    };

    const handleForgotPasswordSubmit = async (e) => {
        e.preventDefault();
        if (validateForgotPassword()) {
            try {
                await forgotPassword(forgotPasswordData);
                setShowOtpInput(true);
            } catch (error) {
                // Error is already handled in AuthContext with toast
            }
        }
    };

    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        if (validateOtp()) {
            try {
                await verifyOTP({
                    email: forgotPasswordData.email,
                    otp: otpData.otp
                });
                // After successful OTP verification, show reset password form
                setShowOtpInput(false);
                setShowResetPassword(true);
            } catch (error) {
                // Error is already handled in AuthContext with toast
            }
        }
    };

    const handleResetPasswordSubmit = async (e) => {
        e.preventDefault();
        if (validateResetPassword()) {
            try {
                await resetPassword({
                    email: forgotPasswordData.email,
                    newPassword: resetPasswordData.newPassword
                });
                // After successful password reset, close the modal
                handleCloseForgotPassword();
            } catch (error) {
                // Error is already handled in AuthContext with toast
            }
        }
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
        return (
            <div className="forgot-password-overlay">
                <div className="forgot-password-form">
                    <div className="forgot-password-header">
                        <h2>Reset Password</h2>
                        <button className="login-close-btn" onClick={handleCloseForgotPassword}>×</button>
                    </div>
                    <div className="forgot-password-content">
                        <div className="forgot-password-icon">
                            <span>🔒</span>
                        </div>
                        <h3>Forgot Your Password?</h3>
                        {!showOtpInput && !showResetPassword ? (
                            <>
                                <p>Enter your email address and we'll send you a link to reset your password.</p>
                                <form onSubmit={handleForgotPasswordSubmit} className="forgot-password-form-inner">
                                    <div className="forgot-input-group">
                                        <label>Email Address</label>
                                        <div className="input-wrapper">
                                            <span className="input-icon">📧</span>
                                            <input
                                                type="email"
                                                name="email"
                                                value={forgotPasswordData.email}
                                                onChange={handleForgotPasswordInputChange}
                                                placeholder="Enter your registered email"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <button type="submit" className="reset-password-btn">
                                        Send Reset Link
                                    </button>
                                </form>
                            </>
                        ) : showOtpInput ? (
                            <>
                                <p>Enter the 6-digit OTP sent to your email address.</p>
                                <form onSubmit={handleOtpSubmit} className="forgot-password-form-inner">
                                    <div className="forgot-input-group">
                                        <label>Enter OTP</label>
                                        <div className="input-wrapper">
                                            <span className="input-icon">🔢</span>
                                            <input
                                                type="text"
                                                name="otp"
                                                value={otpData.otp}
                                                onChange={handleOtpInputChange}
                                                placeholder="Enter 6-digit OTP"
                                                maxLength="6"
                                                className={otpErrors.otp ? 'error' : ''}
                                                required
                                            />
                                        </div>
                                        {otpErrors.otp && <span className="error-message">{otpErrors.otp}</span>}
                                    </div>
                                    <button type="submit" className="reset-password-btn">
                                        Verify OTP
                                    </button>
                                </form>
                            </>
                        ) : (
                            <>
                                <p>Create your new password.</p>
                                <form onSubmit={handleResetPasswordSubmit} className="forgot-password-form-inner">
                                    <div className="forgot-input-group">
                                        <label>New Password</label>
                                        <div className="input-wrapper">
                                            <span className="input-icon">🔒</span>
                                            <input
                                                type="password"
                                                name="newPassword"
                                                value={resetPasswordData.newPassword}
                                                onChange={handleResetPasswordInputChange}
                                                placeholder="Enter new password"
                                                className={resetPasswordErrors.newPassword ? 'error' : ''}
                                                required
                                            />
                                        </div>
                                        {resetPasswordErrors.newPassword && <span className="error-message">{resetPasswordErrors.newPassword}</span>}
                                    </div>
                                    <div className="forgot-input-group">
                                        <label>Confirm Password</label>
                                        <div className="input-wrapper">
                                            <span className="input-icon">🔒</span>
                                            <input
                                                type="password"
                                                name="confirmPassword"
                                                value={resetPasswordData.confirmPassword}
                                                onChange={handleResetPasswordInputChange}
                                                placeholder="Confirm new password"
                                                className={resetPasswordErrors.confirmPassword ? 'error' : ''}
                                                required
                                            />
                                        </div>
                                        {resetPasswordErrors.confirmPassword && <span className="error-message">{resetPasswordErrors.confirmPassword}</span>}
                                    </div>
                                    <button type="submit" className="reset-password-btn">
                                        Reset Password
                                    </button>
                                </form>
                            </>
                        )}
                        
                        <button type="button" className="back-to-login-btn" onClick={handleCloseForgotPassword}>
                            Back to Login
                        </button>
                    </div>
                </div>
            </div>
        );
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
                        <button className="login-close-btn" onClick={handleCloseLogin}>×</button>
                    </a>
                </div>
                <div className="login-popup-content">
                    <div className="login-popup-left">
                        <div className="login-welcome-section">
                            <h3>Welcome Back</h3>
                            <p>Access your doctor network and connect with healthcare professionals worldwide</p>
                            <div className="login-features-list">
                                <div className="login-feature-item">
                                    <span className="feature-icon">🏥</span>
                                    <span>Connect with Doctors Network</span>
                                </div>
                                <div className="login-feature-item">
                                    <span className="feature-icon">🤝</span>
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
                            <div className="login-input-group ">
                                <label>Email Address</label>
                                <div className="input-wrapper-login w-full!">
                                    <span className="input-icon">📧</span>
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
                                    <span className="input-icon">🔒</span>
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
                                        {showPassword ? "👁️" : "👁️‍🗨️"}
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
