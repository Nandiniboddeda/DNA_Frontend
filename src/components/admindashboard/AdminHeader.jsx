import { useState } from "react";


export function AdminHeader(){

    const [activeSection, setActiveSection] = useState('dashboard');
const [profileClicked, setProfileClicked] = useState(false);
    const [showLogout, setShowLogout] = useState(false);

        const handleProfileClick = () => {
        setProfileClicked(!profileClicked);
        setShowLogout(!profileClicked);
    };


    return(
        <header className="dashboard-header">
                    <div className="dashboard-header-content">
                        <div className="dashboard-header-left">
                            <h1 className="dashboard-title text-black">{activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}</h1>
                            <div className="dna-profile-container">
                                <button className="dna-profile-btn" title="Profile" onClick={handleProfileClick}>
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
                        <div className="dashboard-header-right">
                        </div>
                    </div>
                </header>

    )
}