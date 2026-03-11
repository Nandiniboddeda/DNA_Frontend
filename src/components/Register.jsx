import React, { useState } from 'react';
import './Register.css';
import PaymentPopup from './admindashboard/events/PaymentPopup';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FaTimes, FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = ({ onClose, onLogin, onLoginSuccess }) => {
    const { setfromrequest,register } = useAuth();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phoneNo: '',
        designation: '',

    });
    const [formErrors, setFormErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showPaymentPopup, setShowPaymentPopup] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const toggleConfirmPasswordVisibility = () => {
        setShowConfirmPassword(!showConfirmPassword);
    };

    const validateForm = () => {
        const errors = {};

        if (!formData.fullName.trim()) {
            errors.fullName = 'Full Name is required';
        }

        if (!formData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = 'Email is invalid';
        }

        if (!formData.password) {
            errors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            errors.password = 'Password must be at least 8 characters';
        }

        if (!formData.confirmPassword) {
            errors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.phoneNo.trim()) {
            errors.phoneNo = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phoneNo.replace(/\s/g, ''))) {
            errors.phoneNo = 'Phone number must be 10 digits';
        }

        if (!formData.designation.trim()) {
            errors.designation = 'Designation is required';
        }

       

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsLoading(true);
        try {
            // Call register on backend
            // await onLoginSuccess(formData, 'register');
            await register(formData);


            // After register succeeds → show PaymentPopup
            // LandingPage will NOT navigate because action === 'register'
            setShowPaymentPopup(true);

        } catch (error) {
            // Show user-friendly error message and keep form open
            const errorMessage = error.response?.data?.message || 
                                error.message || 
                                'Registration failed. Please check your information and try again.';
            console.error('Registration failed:', error);
            // Form remains visible for user to correct and retry
        } finally {
            setIsLoading(false);
        }
    };

    const handleCloseForm = () => {
        setFormData({
            fullName: '',
            email: '',
            password: '',
            confirmPassword: '',
            phoneNo: '',
            designation: '',
        });
        setFormErrors({});
        setShowPaymentPopup(false);
        onClose();
    };

    const handlePaymentClose = () => {
        setShowPaymentPopup(false);
        setfromrequest(null); // Reset fromrequest when closing
        handleCloseForm();
    };

    return (
        <div className="popup-overlay">
            {/* Hide register form when payment popup is visible */}
            {!showPaymentPopup && (
                <div className="popup-form">
                    <div className="popup-header register-header">
                        <h2>Register with Doctors Alliance Network</h2>
                        <a href="https://dev.dna.mba/"> <button className="close-btn"><FaTimes /></button> </ a>
                    </div>
                    <form onSubmit={handleSubmit} className="registration-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Full Name *</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    className={formErrors.fullName ? 'error' : ''}
                                    placeholder="your full name"
                                />
                                {formErrors.fullName && <span className="error-message">{formErrors.fullName}</span>}
                            </div>
                            <div className="form-group">
                                <label>Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={formErrors.email ? 'error' : ''}
                                    placeholder="your email id"
                                />
                                {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Password *</label>
                                <div className="input-wrapper">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className={formErrors.password ? 'error' : ''}
                                        placeholder="Min. 8 characters"
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle-btn"
                                        onClick={togglePasswordVisibility}
                                    >
                                        {showPassword ? <FaEye /> : <FaEyeSlash />}
                                    </button>
                                </div>
                                {formErrors.password && <span className="error-message">{formErrors.password}</span>}
                            </div>
                            <div className="form-group">
                                <label>Confirm Password *</label>
                                <div className="input-wrapper">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        className={formErrors.confirmPassword ? 'error' : ''}
                                        placeholder="Re-enter your password"
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle-btn"
                                        onClick={toggleConfirmPasswordVisibility}
                                    >
                                        {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
                                    </button>
                                </div>
                                {formErrors.confirmPassword && <span className="error-message">{formErrors.confirmPassword}</span>}
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Phone Number *</label>
                                <input
                                    type="tel"
                                    name="phoneNo"
                                    value={formData.phoneNo}
                                    onChange={handleInputChange}
                                    className={formErrors.phoneNo ? 'error' : ''}
                                    placeholder="minimum 10 digits"
                                />
                                {formErrors.phoneNo && <span className="error-message">{formErrors.phoneNo}</span>}
                            </div>
                            <div className="form-group">
                                <label>Designation *</label>
                                <input
                                    type="text"
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleInputChange}
                                    className={formErrors.designation ? 'error' : ''}
                                    placeholder="your designation"
                                />
                                {formErrors.designation && <span className="error-message">{formErrors.designation}</span>}
                            </div>
                        </div>

                    

                        <div className="form-actions">
                            <a href='https://dev.dna.mba/'>
                                <button type="button" className="btn-cancel" onClick={handleCloseForm}>
                                    Cancel
                                </button>
                            </a>
                            <button type="submit" className="btn-submit" disabled={isLoading}>
                                {isLoading ? 'Registering...' : 'Register'}
                            </button>
                        </div>
                        <div className="login-link">
                            <p>Already registered user? <Link to="/login"><button className="btn-logins" >Login</button></Link></p>
                            <p className="payment-link-text">You already registered? <button className="btn-logins btn-payment-link" onClick={() => { setfromrequest(true); setShowPaymentPopup(true); }}>Open Payment</button></p>
                        </div>
                    </form>
                </div>
            )}

            {/* Payment Popup shows AFTER register, register form hides */}
            {showPaymentPopup && (
                <PaymentPopup
                    onClose={handlePaymentClose}
                />
            )}
        </div>
    );
};

export default Register;
