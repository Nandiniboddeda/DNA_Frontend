import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LandingPage from './components/LandingPage';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/doctorDashboard/Dashboard/Dashboard';
import AdminAuth from './components/admindashboard/AdminAuth';
import AdminDashboard from './components/admindashboard/AdminDashboard';
import EventDetail from './components/eventCard/EventDetail';
import DNA_logo_copy from './assets/DNA logo copy.jpg.jpeg';
import './App.css';
import AxiosInterceptor from './components/AxiosIntercepter';

function App() {
   

    return (
        <AuthProvider>
            <AxiosInterceptor >
                <AppContent />
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                />
            </AxiosInterceptor>
        </AuthProvider>
    );
}

function AppContent({ showRegisterForm, showLoginForm, onLogin, onRegister, onCloseRegister, onCloseLogin }) {

    return (
        <Routes>
            <Route path='/' element={<Navigate to="/landing" replace/>}/>
            <Route path='/landing' element={<LandingPage/>}/>
            
            <Route path="/admin" element={<AdminAuth />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/event/:eventId" element={<EventDetail />} />
            
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}

export default App;
