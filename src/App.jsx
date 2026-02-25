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
import UsersManagement from './components/admindashboard/Users/UsersManagement';
import RoleManagement from './components/admindashboard/Roles/RoleManagement';
import MembersManagement from './components/admindashboard/Members/MembersManagement';
import EventsManagement from './components/admindashboard/events/EventsManagement';
import SettingsManagement from './components/admindashboard/Settings/SettingsManagement';
import Members from './components/subLandingPages/MembersPlan';
import Features from './components/subLandingPages/Features';
import Testimonials from './components/subLandingPages/Testimonials';
import About from './consulting-section/components/About';
import AboutPage from './components/subLandingPages/About';
import Blogs from './components/subLandingPages/Blogs';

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
            <Route path='/about' element={<AboutPage />} />
            <Route path='/memberShip' element={<Members />} />
            <Route path='/features' element={<Features />} />
            <Route path='/testimonials' element={<Testimonials />} />
            <Route path='/blogs' element={<Blogs />} />
            
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/admin" element={<AdminAuth />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UsersManagement />} />
            <Route path="/admin/rolemanagement" element={<RoleManagement />} />
            <Route path="/admin/members" element={<MembersManagement />} />
            <Route path="/admin/events" element={<EventsManagement />} />
            <Route path="/admin/settings" element={<SettingsManagement />} />


            
            
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}

export default App;
