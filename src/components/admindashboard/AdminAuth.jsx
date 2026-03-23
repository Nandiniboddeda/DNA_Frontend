import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Eye, EyeOff, ShieldCheck, Lock, X, ArrowRight, Loader } from 'lucide-react';
import './AdminAuth.css';
import useAdminUsers from '../../hooks/AdminHook';
import { useAdminLogin, useAuthCheck } from '../../api/hooks';
import { useAppNavigate } from '../../helpers/navigateHelper';

const AdminAuth = () => {
    const navigate = useAppNavigate(); 

    const {mutate:adminLogin,isPending:isLoginLoading,data:adminLoginData,isSuccess,status}=useAdminLogin()
    const{data}=useAuthCheck()
        if(data?.message==="Authorization Successfull"){
            navigate("/dashboard")
        }
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [emailFocus, setEmailFocus] = useState(false);
    const [passFocus, setPassFocus] = useState(false);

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
        <div className="admin-auth-container">
            <div className="admin-login-card">
                {/* Close button */}
                {/* <button className="admin-close-btn">
                    <X size={15} color="#fff" strokeWidth={2.5} />
                </button> */}

                <div className="admin-card-content">
                    {/* Headline */}
                    <h1 className="admin-headline">
                        Welcome <em>back,</em> Admin.
                    </h1>

                    <p className="admin-subtitle">
                        Sign in to your Admin dashboard
                    </p>

                    {/* Email Field */}
                    <div className="admin-form-group">
                        <label className={`admin-form-label ${emailFocus ? 'email-focused' : ''}`}>
                            Email Address
                        </label>
                        <div className="admin-input-wrapper">
                            <div className={`admin-input-icon ${emailFocus ? 'email-focused' : ''}`}>
                                <Mail size={16} strokeWidth={1.6} />
                            </div>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                onFocus={() => setEmailFocus(true)}
                                onBlur={() => setEmailFocus(false)}
                                placeholder="admin@company.com"
                                className={`admin-form-input ${errors.email ? 'dna-error' : ''} ${emailFocus ? 'email-focus' : ''}`}
                                autoComplete="email"
                            />
                        </div>
                        {errors.email && <span className="dna-error-message">{errors.email}</span>}
                    </div>

                    {/* Password Field */}
                    <div className="admin-form-group password-group">
                        <label className={`admin-form-label ${passFocus ? 'pass-focused' : ''}`}>
                            Password
                        </label>
                        <div className="admin-input-wrapper">
                            <div className={`admin-input-icon ${passFocus ? 'pass-focused' : ''}`}>
                                <Lock size={16} strokeWidth={1.6} />
                            </div>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                onFocus={() => setPassFocus(true)}
                                onBlur={() => setPassFocus(false)}
                                placeholder="Enter your password"
                                className={`admin-form-input password-input ${errors.password ? 'dna-error' : ''} ${passFocus ? 'pass-focus' : ''}`}
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                className={`admin-password-toggle ${showPassword ? 'active' : ''}`}
                                onClick={togglePasswordVisibility}
                            >
                                {showPassword ? <EyeOff size={16} strokeWidth={1.6} /> : <Eye size={16} strokeWidth={1.6} />}
                            </button>
                        </div>
                        {errors.password && <span className="dna-error-message">{errors.password}</span>}
                    </div>

                    

                    {/* Submit Button */}
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        className={`admin-submit-btn ${isLoginLoading ? 'loading' : ''}`}
                        disabled={isLoginLoading}
                    >
                        {isLoginLoading ? (
                            <div className="admin-loading-spinner">
                                <Loader size={24} className="admin-loader-icon" />
                            </div>
                        ) : (
                            <>
                                <span>Sign In to Portal</span>
                                <ArrowRight size={18} strokeWidth={2.2} />
                            </>
                        )}
                    </button>

        
                </div>
            </div>
        </div>
    );
};

export default AdminAuth;
