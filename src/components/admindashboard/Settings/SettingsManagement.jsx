import React, { useState } from 'react';
import ComingSoon from '../../ComingSoon';
import './SettingsManagement.css';

const SettingsManagement = ({ onBack }) => {
    // Commented out settings state since we're showing ComingSoon page
    /*
    const [generalSettings, setGeneralSettings] = useState({
        systemName: 'DNA Network Admin',
        adminEmail: 'admin@dnanetwork.com',
        timezone: 'UTC-5:00 Eastern Time',
        maxUsers: 10000,
        sessionTimeout: '30 minutes'
    });

    const [securitySettings, setSecuritySettings] = useState({
        passwordPolicy: 'Strong (8+ chars)',
        twoFactorAuth: true,
        loginAttempts: 5,
        lockoutDuration: '15 minutes',
        sessionEncryption: true
    });

    const [notificationSettings, setNotificationSettings] = useState({
        emailNotifications: true,
        smsNotifications: false,
        pushNotifications: true,
        weeklyReports: true,
        emergencyAlerts: true
    });

    const handleSaveSettings = () => {
        console.log('Saving settings:', { generalSettings, securitySettings, notificationSettings });
        alert('Settings saved successfully!');
    };
    */

    return (
        <div className="dna-settings-content">
            {/* <div className="dna-settings-page-header">
                <div className="dna-settings-header-left">
                    {onBack && (
                        <button className="dna-settings-back-btn" onClick={onBack}>
                            ← Back
                        </button>
                    )}
                    <h2>Settings</h2>
                </div>
            </div> */}
            
            {/* Show ComingSoon page instead of settings form */}
            <ComingSoon />
        </div>
    );
};

export default SettingsManagement;
