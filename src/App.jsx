import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LandingPage from './components/LandingPage';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/doctorDashboard/Dashboard/Dashboard';
import AdminAuth from './components/admindashboard/AdminAuth';
import AdminDashboard from './components/admindashboard/AdminLayout';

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
import DashboardOverview from './components/admindashboard/Overview/DashboardOverview';
import { DoctorLayout } from './components/doctorDashboard/DoctorLayout';
import Events from './components/doctorDashboard/Events/Events';
import Network from './components/doctorDashboard/Network/Network';

import Settings from './components/doctorDashboard/Settings/Settings';
import ViewProfile from './components/doctorDashboard/Settings/Profile/ViewProfile';
import Profile from './components/doctorDashboard/Settings/Profile/Profile';
import Notifications from './components/doctorDashboard/Settings/Notifications/Notifications';
import Security from './components/doctorDashboard/Settings/Security/Security';
import Privacy from './components/doctorDashboard/Settings/Privacy/Privacy';
import { EventsPage } from './components/doctorDashboard/Events/EventsPage';
import ViewProfilePopUp from './components/doctorDashboard/Settings/Profile/ViewProfilePopUp';

import ProfileView from './components/doctorDashboard/Settings/Profile/NewProfile';
import PaymentManagement from './components/admindashboard/Payment/PaymentManagement';
import ShareProfileView from './components/doctorDashboard/Settings/Profile/ShareProfileView';
import DNALoginPage from './components/DNALoginPage';
import DNALogin    from "./components/DNALogin";
import DNARegister from "./components/DNARegister";
import '@knadh/oat/oat.min.css';
import '@knadh/oat/oat.min.js';
import EventDetail from './components/eventCard/EventDetail';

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

function AppContent() {

    return (
        <Routes>
            {/* <Route path='/' element={<Navigate to="/landing" replace/>}/> */}
            <Route path='/landing' element={<LandingPage/>}/>
             <Route path='/login' element={<DNALogin />} />
             <Route path='/register' element={<DNARegister />} />
             <Route path='/about' element={<AboutPage />} />
            <Route path='/memberShip' element={<Members />} />
            <Route path='/features' element={<Features />} />
            <Route path='/testimonials' element={<Testimonials />} />
            <Route path='/blogs' element={<Blogs />} />
            <Route path='/viewProfile/:userId' element={<ShareProfileView />} />
            <Route path='/dnalogin' element={<DNALoginPage />} />

            <Route element={<DoctorLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/events" element={<Events />}/>
                <Route path="/eventsPage" element={<EventsPage />}/>
                <Route path="/eventsDetail" element={<EventDetail />}/>
                <Route path="/network" element={<Network initialTab="find-doctors"/>} />
                <Route path="/settings" element={<Settings/>} />
                <Route path="/profile" element={<ProfileView/>} />
                <Route path="/edit-profile" element={<Profile onMenuClick={() => {}} />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/security" element={<Security />} />
                
                

            </Route>
            

            <Route path="/admin/login" element={<AdminAuth />} />

            <Route path="/admin" element={<AdminDashboard />}>
                <Route index  element={<Navigate to="/admin/login" replace />} />
                <Route path="dashboard" element={<DashboardOverview />} />
                <Route path="users" element={<UsersManagement />} />
                <Route path="rolemanagement" element={<RoleManagement />} />
                <Route path="members" element={<MembersManagement />} />
                <Route path="events" element={<EventsManagement />} />
                <Route path="payments" element={<PaymentManagement />} />
                <Route path="settings" element={<SettingsManagement />} />
                <Route path="profile" element={<ProfileView />} />
                <Route path="editProfile" element={<Profile onMenuClick={() => {}} />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    );
}

export default App;
