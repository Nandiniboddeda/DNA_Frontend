import React, { useEffect, useState } from 'react';
import './AdminDashboard.css';
import DashboardOverview from './Overview/DashboardOverview';
import UsersManagement from './Users/UsersManagement';
import MembersManagement from './Members/MembersManagement';
import EventsManagement from './events/EventsManagement';
import SettingsManagement from './Settings/SettingsManagement';
import dnaLogo from '../../assets/DNA logo copy.jpg.jpeg';
import useAdminUsers from '../../hooks/AdminHook';

const AdminDashboard = () => {
    const [activeSection, setActiveSection] = useState('dashboard');
    const [navigationHistory, setNavigationHistory] = useState(['dashboard']);
    const [showLogout, setShowLogout] = useState(false);
    const{refetchUsers}=useAdminUsers()

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'users', label: 'Users', icon: '👥' },
        { id: 'members', label: 'Members', icon: '👨‍⚕️' },
        { id: 'events', label: 'Events', icon: '📅' },
        { id: 'settings', label: 'Settings', icon: '⚙️' }
    ];

    const handleSectionChange = (sectionId) => {
        if (sectionId !== activeSection) {
            setNavigationHistory(prev => [...prev, activeSection]);
            setActiveSection(sectionId);
        }
    };

    const handleBack = () => {
        if (navigationHistory.length > 1) {
            const newHistory = [...navigationHistory];
            const previousSection = newHistory.pop();
            setNavigationHistory(newHistory);
            setActiveSection(previousSection);
        }
    };

    const handleLogout = () => {
        const confirmLogout = window.confirm('Are you sure you want to logout?');
        if (confirmLogout) {
            window.location.href = '/admin';
        }
    };

    const renderContent = () => {
        switch(activeSection) {
            case 'dashboard':
                return <DashboardOverview />;
            case 'users':
                return <UsersManagement onBack={handleBack} />;
            case 'members':
                return <MembersManagement onBack={handleBack} />;
            case 'events':
                return <EventsManagement onBack={handleBack} />;
            case 'settings':
                return <SettingsManagement onBack={handleBack} />;
            default:
                return <DashboardOverview />;
        }
    };

    useEffect(()=>{
        refetchUsers()
    },[])

    return (
        <div className="dna-admin-dashboard">
            {/* Header */}
            <header className="dna-dashboard-header">
                <div className="dna-header-left">
                    <img src={dnaLogo} alt="DNA Network Logo" className="dna-logo-img" />
                    <span className="dna-header-subtitle">Admin Dashboard</span>
                </div>
                <div className="dna-header-right">
                    <div 
                        className="dna-profile-container"
                        onMouseEnter={() => setShowLogout(true)}
                        onMouseLeave={() => setShowLogout(false)}
                    >
                        <button className="dna-profile-btn" title="Profile">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                        </button>
                        {showLogout && (
                            <button 
                                className="dna-logout-btn-hover"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        )}
                    </div>
                </div>
            </header>

            <div className="dna-dashboard-content">
                {/* Sidebar */}
                <aside className="dna-sidebar">
                    <nav className="dna-sidebar-nav">
                        {menuItems.map(item => (
                            <button
                                key={item.id}
                                className={`dna-nav-item ${activeSection === item.id ? 'active' : ''}`}
                                onClick={() => handleSectionChange(item.id)}
                            >
                                <span className="dna-nav-icon">{item.icon}</span>
                                <span className="dna-nav-label">{item.label}</span>
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="dna-main-content">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
