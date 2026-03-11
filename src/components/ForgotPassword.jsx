import React, { useState } from 'react';
import './ForgotPassword.css';
import { useAuth } from '../context/AuthContext';
import { FaLock, FaEnvelope, FaTimes } from 'react-icons/fa';

const ForgotPassword = ({ onClose }) => {
    const { forgotPassword, verifyOTP, resetPassword } = useAuth();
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
    const [otpErrors, setOtpErrors] = useState({});
    const [resetPasswordErrors, setResetPasswordErrors] = useState({});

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

    const handleCloseForgotPassword = () => {
        onClose();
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

    return (
        <div className="forgot-password-overlay">
            <div className="forgot-password-form">
                <div className="forgot-password-header">
                    <h2>Reset Password</h2>
                    <button className="forgot-password-close-btn" onClick={handleCloseForgotPassword}><FaTimes /></button>
                </div>
                <div className="forgot-password-content">
                    {/* <div className="forgot-password-icon">
                        <span><FaLock /></span>
                    </div> */}
                    <h3>Forgot Your Password?</h3>
                    {!showOtpInput && !showResetPassword ? (
                        <>
                            <p>Enter your email address and we'll send you a link to reset your password.</p>
                            <form onSubmit={handleForgotPasswordSubmit} className="forgot-password-form-inner">
                                <div className="forgot-input-group">
                                    <label>Email Address</label>
                                    <div className="forgot-input-wrapper">
                                        <span className="forgot-input-icon"><FaEnvelope /></span>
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
                                <button type="submit" className="forgot-reset-password-btn">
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
                                    <div className="forgot-input-wrapper">
                                        <span className="forgot-input-icon">🔢</span>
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
                                    {otpErrors.otp && <span className="forgot-error-message">{otpErrors.otp}</span>}
                                </div>
                                <button type="submit" className="forgot-reset-password-btn">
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
                                    <div className="forgot-input-wrapper">
                                        <span className="forgot-input-icon"><FaLock /></span>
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
                                    {resetPasswordErrors.newPassword && <span className="forgot-error-message">{resetPasswordErrors.newPassword}</span>}
                                </div>
                                <div className="forgot-input-group">
                                    <label>Confirm Password</label>
                                    <div className="forgot-input-wrapper">
                                        <span className="forgot-input-icon"><FaLock /></span>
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
                                    {resetPasswordErrors.confirmPassword && <span className="forgot-error-message">{resetPasswordErrors.confirmPassword}</span>}
                                </div>
                                <button type="submit" className="forgot-reset-password-btn">
                                    Reset Password
                                </button>
                            </form>
                        </>
                    )}
                    
                    <button type="button" className="forgot-back-to-login-btn" onClick={handleCloseForgotPassword}>
                        Back to Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
