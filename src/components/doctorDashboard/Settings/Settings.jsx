import React, { useState } from 'react';
import { User, Shield, Bell, Lock, ArrowLeft, X } from 'lucide-react';
import './Settings.css';
import { Link } from 'react-router-dom';

const Settings = ({ onBack,onMenuClick }) => {
  const [showPopup, setShowPopup] = useState(false);

  const handleCardClick = () => {
    setShowPopup(true);
  };

  const handleProfileCardClick = () => {
    if (onMenuClick) {
      onMenuClick('Settings > Profile');
    } 
  };
  const handleClosePopup = (e) => {
    if (e) e.stopPropagation();
    setShowPopup(false);
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        {onBack && (
          <button className="settings-back-btn" onClick={onBack}>
            <ArrowLeft size={20} />
            Back
          </button>
        )}
        <p>Manage your account settings and preferences</p>
      </div>

      <div className="settings-content">
        <div className="settings-info">
          
          <Link to="/profile">
              <div className="info-card" onClick={handleProfileCardClick}>
                <User className="info-icon" />
                <h3>Profile</h3>
              </div> 
          </Link>
          
          <div className="info-card" onClick={handleCardClick}>
            <Shield className="info-icon" />
            <h3>Privacy</h3>
          </div>
          
          <div className="info-card" onClick={handleCardClick}>
            <Bell className="info-icon" />
            <h3>Notifications</h3>
          </div>
          
          <div className="info-card" onClick={handleCardClick}>
            <Lock className="info-icon" />
            <h3>Security</h3>
          </div>
        </div>

        {showPopup && (
          <div className="popup-overlay" onClick={handleClosePopup}>
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-button" onClick={handleClosePopup}>
                <X size={20} />
              </button>
              <h2>Coming Soon</h2>
              <p>This feature is under development and will be available soon!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
