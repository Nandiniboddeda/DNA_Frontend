import { useState } from "react";
import "./AdminHeader.css"
import { useNavigate } from "react-router-dom";
import { useSignOut } from "../../api/hooks";

export function AdminHeader({activeSection}){

    // const [activeSection, setActiveSection] = useState('dashboard');
const [profileClicked, setProfileClicked] = useState(false);
    const [showLogout, setShowLogout] = useState(false);
    const navigate=useNavigate()
    const{mutate:signOut}=useSignOut();

    

    const handleLogout = () => {
        const confirmLogout = window.confirm('Are you sure you want to logout?');
        if (confirmLogout) {
            signOut();
            navigate('/admin/login');
        }
    };

    const handleProfileClick = () => {
        setProfileClicked(!profileClicked);
        setShowLogout(!profileClicked);
    };

    const handleLogoutClick = () => {
        handleLogout();
        setProfileClicked(false);
        setShowLogout(false);
    };

    return(
        <header className="admin-dashboard-header">
                    <div className="admin-dashboard-header-content">
                        <div className="admin-dashboard-header-left">
                            <h1 className="admin-dashboard-title text-black"></h1>
                        </div>
                        <div className="admin-dashboard-header-right">
                            <div className="dna-profile-container">
                                <button className="dna-profile-btn" onClick={handleProfileClick}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                </button>
                                {(showLogout || profileClicked) && (
                                    <button 
                                        className="dna-logout-btn-hover"
                                        onClick={handleLogoutClick}
                                    >
                                        Logout
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

    )
}