import React, { useState } from 'react';
import './SettingsManagement.css';

const SettingsManagement = ({ onBack }) => {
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

    return (
        <div className="dna-settings-content">
            <div className="dna-settings-page-header">
                <div className="dna-settings-header-left">
                    {onBack && (
                        <button className="dna-settings-back-btn" onClick={onBack}>
                            ← Back
                        </button>
                    )}
                    <h2>System Settings</h2>
                </div>
            </div>
            
            <div className="dna-settings-grid">
                {/* General Settings */}
                <div className="dna-settings-setting-card">
                    <h3>General Settings</h3>
                    <div className="dna-settings-setting-item">
                        <label>System Name</label>
                        <input
                            type="text"
                            value={generalSettings.systemName}
                            onChange={(e) => setGeneralSettings({...generalSettings, systemName: e.target.value})}
                        />
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Admin Email</label>
                        <input
                            type="email"
                            value={generalSettings.adminEmail}
                            onChange={(e) => setGeneralSettings({...generalSettings, adminEmail: e.target.value})}
                        />
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Time Zone</label>
                        <select
                            value={generalSettings.timezone}
                            onChange={(e) => setGeneralSettings({...generalSettings, timezone: e.target.value})}
                        >
                            <option>UTC-5:00 Eastern Time</option>
                            <option>UTC-6:00 Central Time</option>
                            <option>UTC-8:00 Pacific Time</option>
                            <option>UTC+0:00 GMT</option>
                            <option>UTC+1:00 CET</option>
                        </select>
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Max Users</label>
                        <input
                            type="number"
                            value={generalSettings.maxUsers}
                            onChange={(e) => setGeneralSettings({...generalSettings, maxUsers: e.target.value})}
                        />
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Session Timeout</label>
                        <select
                            value={generalSettings.sessionTimeout}
                            onChange={(e) => setGeneralSettings({...generalSettings, sessionTimeout: e.target.value})}
                        >
                            <option>15 minutes</option>
                            <option>30 minutes</option>
                            <option>1 hour</option>
                            <option>2 hours</option>
                        </select>
                    </div>
                </div>

                {/* Security Settings */}
                <div className="dna-settings-setting-card">
                    <h3>Security Settings</h3>
                    <div className="dna-settings-setting-item">
                        <label>Password Policy</label>
                        <select
                            value={securitySettings.passwordPolicy}
                            onChange={(e) => setSecuritySettings({...securitySettings, passwordPolicy: e.target.value})}
                        >
                            <option>Basic (6+ chars)</option>
                            <option>Strong (8+ chars)</option>
                            <option>Very Strong (12+ chars)</option>
                        </select>
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Two-Factor Authentication</label>
                        <select
                            value={securitySettings.twoFactorAuth}
                            onChange={(e) => setSecuritySettings({...securitySettings, twoFactorAuth: e.target.value === 'true'})}
                        >
                            <option value="true">Enabled</option>
                            <option value="false">Disabled</option>
                        </select>
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Max Login Attempts</label>
                        <input
                            type="number"
                            value={securitySettings.loginAttempts}
                            onChange={(e) => setSecuritySettings({...securitySettings, loginAttempts: e.target.value})}
                        />
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Lockout Duration</label>
                        <select
                            value={securitySettings.lockoutDuration}
                            onChange={(e) => setSecuritySettings({...securitySettings, lockoutDuration: e.target.value})}
                        >
                            <option>5 minutes</option>
                            <option>15 minutes</option>
                            <option>30 minutes</option>
                            <option>1 hour</option>
                        </select>
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Session Encryption</label>
                        <select
                            value={securitySettings.sessionEncryption}
                            onChange={(e) => setSecuritySettings({...securitySettings, sessionEncryption: e.target.value === 'true'})}
                        >
                            <option value="true">Enabled</option>
                            <option value="false">Disabled</option>
                        </select>
                    </div>
                </div>

                {/* Notification Settings */}
                <div className="dna-settings-setting-card">
                    <h3>Notification Settings</h3>
                    <div className="dna-settings-setting-item">
                        <label>Email Notifications</label>
                        <select
                            value={notificationSettings.emailNotifications}
                            onChange={(e) => setNotificationSettings({...notificationSettings, emailNotifications: e.target.value === 'true'})}
                        >
                            <option value="true">Enabled</option>
                            <option value="false">Disabled</option>
                        </select>
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>SMS Notifications</label>
                        <select
                            value={notificationSettings.smsNotifications}
                            onChange={(e) => setNotificationSettings({...notificationSettings, smsNotifications: e.target.value === 'true'})}
                        >
                            <option value="true">Enabled</option>
                            <option value="false">Disabled</option>
                        </select>
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Push Notifications</label>
                        <select
                            value={notificationSettings.pushNotifications}
                            onChange={(e) => setNotificationSettings({...notificationSettings, pushNotifications: e.target.value === 'true'})}
                        >
                            <option value="true">Enabled</option>
                            <option value="false">Disabled</option>
                        </select>
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Weekly Reports</label>
                        <select
                            value={notificationSettings.weeklyReports}
                            onChange={(e) => setNotificationSettings({...notificationSettings, weeklyReports: e.target.value === 'true'})}
                        >
                            <option value="true">Enabled</option>
                            <option value="false">Disabled</option>
                        </select>
                    </div>
                    <div className="dna-settings-setting-item">
                        <label>Emergency Alerts</label>
                        <select
                            value={notificationSettings.emergencyAlerts}
                            onChange={(e) => setNotificationSettings({...notificationSettings, emergencyAlerts: e.target.value === 'true'})}
                        >
                            <option value="true">Enabled</option>
                            <option value="false">Disabled</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="dna-settings-actions">
                <button className="dna-settings-save-btn" onClick={handleSaveSettings}>
                    Save Settings
                </button>
            </div>
        </div>
    );
};

export default SettingsManagement;
