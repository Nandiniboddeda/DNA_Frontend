import React, { useState } from 'react';
import './AdminDashboard.css';
import DashboardOverview from './DashboardOverview';
import UsersManagement from './UsersManagement';
import MembersManagement from './MembersManagement';
import EventsManagement from './EventsManagement';
import SettingsManagement from './SettingsManagement';

const AdminDashboard = () => {
    const [activeSection, setActiveSection] = useState('dashboard');

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'users', label: 'Users', icon: '👥' },
        { id: 'members', label: 'Members', icon: '👨‍⚕️' },
        { id: 'events', label: 'Events', icon: '📅' },
        { id: 'settings', label: 'Settings', icon: '⚙️' }
    ];

    const renderContent = () => {
        switch(activeSection) {
            case 'dashboard':
                return <DashboardOverview />;
            case 'users':
                return <UsersManagement />;
            case 'members':
                return <MembersManagement />;
            case 'events':
                return <EventsManagement />;
            case 'settings':
                return <SettingsManagement />;
            default:
                return <DashboardOverview />;
        }
    };

    return (
        <div className="dna-admin-dashboard">
            {/* Header */}
            <header className="dna-dashboard-header">
                <div className="dna-header-left">
                    <h1 className="dna-logo">🧬 DNA Network</h1>
                    <span className="dna-header-subtitle">Admin Dashboard</span>
                </div>
                <div className="dna-header-right">
                    <button className="dna-logout-btn" onClick={() => window.location.href = '/admin'}>
                        Logout
                    </button>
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
                                onClick={() => setActiveSection(item.id)}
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
