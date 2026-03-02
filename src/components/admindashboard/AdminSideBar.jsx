
import { useState } from 'react';
import dnaLogo from '../../assets/DNA logo copy.jpg.jpeg';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import "./AdminSideBar.css"
import { hasAccess } from '../../helpers/checkAccess';

export function AdminSideBar({activeSection}){
        const location=useLocation();

    
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' ,path:"/admin/dashboard",accessName:"*"},
        { id: 'users', label: 'Users', icon: '👥' ,path:"/admin/users",accessName:"users:read"},
        { id: 'roles', label: 'Role Management', icon: '🔐',path:"/admin/rolemanagement" ,accessName:"roleManagement:read"},
        { id: 'members', label: 'Members', icon: '👨‍⚕️',path:"/admin/members",accessName:"members:read" },
        { id: 'events', label: 'Events', icon: '📅' ,path:"/admin/events",accessName:"events:read"},
        { id: 'payment', label: 'Payments', icon: '💳',path:"/admin/payments" ,accessName:"payments:read" },
        { id: 'settings', label: 'Settings', icon: '⚙️',path:"/admin/settings" ,accessName:"settings:read"}
    ];
    console.log({activeSection})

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
                       hasAccess(item?.accessName)&& <Link to={item?.path}>
                            <button
                                key={item.id}
                                className={`dna-nav-item ${location.pathname === item.path ? 'active' : ''}`}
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