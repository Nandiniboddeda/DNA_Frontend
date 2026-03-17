import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminAuth.css';
import useAdminUsers from '../../hooks/AdminHook';
import { useAdminLogin } from '../../api/hooks';
import { useAppNavigate } from '../../helpers/navigateHelper';

const AdminAuth = () => {
    const navigate = useAppNavigate(); 

    const {mutate:adminLogin,isPending:isLoginLoading,data:adminLoginData,isSuccess,status}=useAdminLogin()
    
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        
        if (!formData.password.trim()) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        console.log("handle submit in adminAuth",formData)
        adminLogin(formData);
        console.log("handle submit in adminAuth-adminLoginData",adminLoginData,isSuccess)
        
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    useEffect(()=>{
        console.log({isSuccess,isLoginLoading,status})
        console.log({adminLoginData:adminLoginData?.response})
        const resStatus=adminLoginData?.success
        console.log("response status",resStatus)
        if(isSuccess&&resStatus){
            navigate("/admin/dashboard");
        }
        
    },[isSuccess,isLoginLoading,status])

    return (
        <div className="dna-admin-auth-container">
            {/* Background Elements */}
            <div className="dna-admin-auth-background">
                {/* Medical-themed background elements */}
                <div className="dna-medical-doodles">
                    <div className="dna-doodle dna-stethoscope">🩺</div>
                    <div className="dna-doodle dna-ecg-line">
                        <svg width="100" height="40" viewBox="0 0 100 40">
                            <path d="M0,20 L20,20 L25,10 L30,30 L35,5 L40,35 L45,15 L50,25 L60,25 L65,10 L70,30 L75,20 L100,20" 
                                  stroke="rgba(177, 18, 38, 0.3)" 
                                  strokeWidth="2" 
                                  fill="none"
                                  className="dna-ecg-path">
                            </path>
                            <animate attributeName="d" 
                                values="M0,20 L20,20 L25,10 L30,30 L35,5 L40,35 L45,15 L50,25 L60,25 L65,10 L70,30 L75,20 L100,20;
                                        M0,20 L20,20 L25,30 L30,10 L35,35 L40,5 L45,25 L50,15 L60,15 L65,30 L70,10 L75,20 L100,20;
                                        M0,20 L20,20 L25,10 L30,30 L35,5 L40,35 L45,15 L50,25 L60,25 L65,10 L70,30 L75,20 L100,20"
                                dur="3s" 
                                repeatCount="indefinite"/>
                        </svg>
                    </div>
                    <div className="dna-doodle dna-dna-helix">🧬</div>
                    <div className="dna-doodle dna-medical-cross">➕</div>
                    <div className="dna-doodle dna-heartbeat">❤️</div>
                    <div className="dna-doodle dna-doctor">👨‍⚕️</div>
                    <div className="dna-doodle dna-pill">💊</div>
                    <div className="dna-doodle dna-microscope">🔬</div>
                </div>
                
                {/* DNA watermark */}
                <div className="dna-dna-watermark">
                    <svg width="300" height="300" viewBox="0 0 300 300" opacity="0.05">
                        <defs>
                            <pattern id="dna-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M10,10 Q20,20 30,10 Q20,0 10,10" fill="none" stroke="#b11226" strokeWidth="1"/>
                                <path d="M10,30 Q20,20 30,30 Q20,40 10,30" fill="none" stroke="#b11226" strokeWidth="1"/>
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#dna-pattern)"/>
                    </svg>
                </div>
            </div>

            {/* Main Login Card */}
            <div className="dna-admin-login-card">
                <div className="dna-login-header">
                    <h1>Admin Login</h1>
                    <p>Secure access for DNA Network administrators</p>
                </div>

                <form onSubmit={handleSubmit} className="dna-login-form">
                    <div className="dna-form-group">
                        <div className="dna-input-wrapper">
                            <span className="dna-input-icon">📧</span>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className={`dna-form-input ${errors.email ? 'dna-error' : ''}`}
                                placeholder="Email address"
                                autoComplete="email"
                            />
                        </div>
                        {errors.email && <span className="dna-error-message">{errors.email}</span>}
                    </div>

                    <div className="dna-form-group">
                        <div className="dna-input-wrapper">
                            <span className="dna-input-icon">🔒</span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className={`dna-form-input ${errors.password ? 'dna-error' : ''}`}
                                placeholder="Password"
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                className="dna-password-toggle"
                                onClick={togglePasswordVisibility}
                            >
                                {showPassword ? "👁️" : "👁️‍🗨️"}
                            </button>
                        </div>
                        {errors.password && <span className="dna-error-message">{errors.password}</span>}
                    </div>

                    <button type="submit" className="dna-login-button" disabled={isLoginLoading}>
                        {isLoginLoading ? (
                            <span className="dna-loading-spinner"></span>
                        ) : (
                            'Login to Admin Panel'
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminAuth;
