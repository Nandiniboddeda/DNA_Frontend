import { useState } from 'react';
import dnaLogo from '../../assets/DNA logo copy.jpg.jpeg';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import "./AdminSideBar.css"
import { hasAccess } from '../../helpers/checkAccess';
import { 
  FiBarChart2, 
  FiUsers, 
  FiShield, 
  FiUser,
  FiCalendar,
  FiCreditCard,
  FiSettings
} from 'react-icons/fi';

export function AdminSideBar({activeSection}){
        const location=useLocation();

    
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <FiBarChart2 />, path:"/admin/dashboard",accessName:"*"},
        { id: 'users', label: 'Users', icon: <FiUsers />, path:"/admin/users",accessName:"users:read"},
        { id: 'roles', label: 'Role Management', icon: <FiShield />,path:"/admin/rolemanagement" ,accessName:"roleManagement:read"},
        { id: 'members', label: 'Members', icon: <FiUser />,path:"/admin/members",accessName:"members:read" },
        { id: 'events', label: 'Events', icon: <FiCalendar />, path:"/admin/events",accessName:"events:read"},
        { id: 'payment', label: 'Payments', icon: <FiCreditCard />,path:"/admin/payments" ,accessName:"payments:read" },
        { id: 'settings', label: 'Settings', icon: <FiSettings />,path:"/admin/settings" ,accessName:"settings:read"}
    ];
    console.log({activeSection},location)

    return(
         <div className="admin-dashboard-sidebar">
                <div className="admin-dashboard-sidebar-header">
                    <div className="admin-dashboard-logo-container">
                        <img src={dnaLogo} alt="DNA Network Logo" className="dna-logo-img" />
                        <span className="admin-dashboard-logo-text">Doctors Network Alliance</span>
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