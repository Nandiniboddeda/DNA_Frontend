import React, { useState } from 'react';
import './DashboardOverview.css';

const DashboardOverview = () => {
    const [stats] = useState({
        totalUsers: 1247,
        activeUsers: 892,
        totalDoctors: 156,
        activeDoctors: 89,
        totalRevenue: 45890,
        monthlyRevenue: 12450
    });

    return (
        <div className="dna-overview-content">
            <h2>Dashboard Overview</h2>
            <div className="dna-stats-grid">
                <div className="dna-stat-card">
                    <div className="dna-stat-icon">👥</div>
                    <div className="dna-stat-info">
                        <h3>Total Users</h3>
                        <span className="dna-stat-number">{stats.totalUsers.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-stat-card">
                    <div className="dna-stat-icon">🟢</div>
                    <div className="dna-stat-info">
                        <h3>Active Users</h3>
                        <span className="dna-stat-number">{stats.activeUsers.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-stat-card">
                    <div className="dna-stat-icon">👨‍⚕️</div>
                    <div className="dna-stat-info">
                        <h3>Total Doctors</h3>
                        <span className="dna-stat-number">{stats.totalDoctors.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-stat-card">
                    <div className="dna-stat-icon">🟢</div>
                    <div className="dna-stat-info">
                        <h3>Active Doctors</h3>
                        <span className="dna-stat-number">{stats.activeDoctors.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-stat-card">
                    <div className="dna-stat-icon">💰</div>
                    <div className="dna-stat-info">
                        <h3>Total Revenue</h3>
                        <span className="dna-stat-number">${stats.totalRevenue.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-stat-card">
                    <div className="dna-stat-icon">📈</div>
                    <div className="dna-stat-info">
                        <h3>Monthly Revenue</h3>
                        <span className="dna-stat-number">${stats.monthlyRevenue.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
