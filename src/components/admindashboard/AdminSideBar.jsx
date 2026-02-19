
import { useState } from 'react';
import dnaLogo from '../../assets/DNA logo copy.jpg.jpeg';
import { Link, useNavigate } from 'react-router-dom';


export function AdminSideBar(){
    
        const [activeSection, setActiveSection] = useState('dashboard');
    
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' ,path:"/admin/dashboard"},
        { id: 'users', label: 'Users', icon: '👥' ,path:"/admin/users"},
        { id: 'roles', label: 'Role Management', icon: '🔐',path:"/admin/rolemanagement" },
        { id: 'members', label: 'Members', icon: '👨‍⚕️',path:"/admin/members" },
        { id: 'events', label: 'Events', icon: '📅' ,path:"/admin/events"},
        { id: 'settings', label: 'Settings', icon: '⚙️',path:"/admin/settings" }
    ];

    return(
         <div className="dashboard-sidebar">
                <div className="dashboard-sidebar-header">
                    <div className="dashboard-logo-container">
                        <img src={dnaLogo} alt="DNA Network Logo" className="dna-logo-img" />
                        <span className="dashboard-logo-text">Doctors Network Alliance</span>
                    </div>
                </div>
                <nav className="dna-sidebar-nav">
                    {menuItems.map(item => (
                        <Link to={item?.path}>
                            <button
                                key={item.id}
                                className={`dna-nav-item ${activeSection === item.id ? 'active' : ''}`}
                            >
                                <span className="dna-nav-icon">{item.icon}</span>
                                <span className="dna-nav-label">{item.label}</span>
                            </button>
                        </Link>
                    ))}
                </nav>
            </div>
    )
}