import { useState } from "react";
import "./AdminHeader.css"
import { useLocation, useNavigate } from "react-router-dom";
import { useSignOut } from "../../api/hooks";
import { adminModulesMapping } from "../../helpers/models";
import { useAppNavigate } from "../../helpers/navigateHelper";

export function AdminHeader({activeSection}){

    // const [activeSection, setActiveSection] = useState('dashboard');
const [profileClicked, setProfileClicked] = useState(false);
    const [showLogout, setShowLogout] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const navigate=useAppNavigate()
    const location=useLocation()
    const{mutate:signOut}=useSignOut();

    

    const handleLogout = () => {
        setShowLogoutConfirm(true);
        setProfileClicked(false);
        setShowLogout(false);
    };

    const handleConfirmLogout = () => {
        signOut();
        navigate('/admin/login');
        setShowLogoutConfirm(false);
    };

    const handleCancelLogout = () => {
        setShowLogoutConfirm(false);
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
        <>
        <header className="admin-dashboard-header ">
                    <div className="admin-dashboard-header-content">
                        <div className="">
                            <p className="font-medium text-xl  text-black">{adminModulesMapping[location.pathname]}</p>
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

            {/* Logout Confirmation Modal */}
            {showLogoutConfirm && (
                <div className="admin-logout-confirm-overlay">
                    <div className="admin-logout-confirm-modal">
                        <div className="admin-logout-confirm-content">
                            <h3>Logout</h3>
                            <p>Are you sure you want to logout?</p>

                            <div className="admin-logout-confirm-actions">
                                <button
                                    className="admin-logout-confirm-btn admin-logout-confirm-yes"
                                    onClick={handleConfirmLogout}
                                >
                                    Yes
                                </button>

                                <button
                                    className="admin-logout-confirm-btn admin-logout-confirm-no"
                                    onClick={handleCancelLogout}
                                >
                                    No
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}