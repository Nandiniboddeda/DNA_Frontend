import React, { useState } from 'react';
import { Users, Stethoscope, UserCircle, Activity, DollarSign, TrendingUp } from 'lucide-react';
import './DashboardOverview.css';
import useAdminUsers from '../../../hooks/AdminHook';

const DashboardOverview = (props) => {

    // const {users, loading} = useAdminUsers();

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
            <div className="dna-overview-stats-grid">
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(59, 130, 246, 0.1)'}}><Users size={24} style={{color: '#3b82f6'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Total Users</h3>
                        <span className="dna-overview-stat-number">
                            {props?.isFetchLoading ? "Loading..." : props?.usersCount}
                        </span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(16, 185, 129, 0.1)'}}><UserCircle size={24} style={{color: '#10b981'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Active Users</h3>
                        <span className="dna-overview-stat-number">{props.activeUsers.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(139, 92, 246, 0.1)'}}><Stethoscope size={24} style={{color: '#8b5cf6'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Total Doctors</h3>
                        <span className="dna-overview-stat-number"> {props.isFetchLoading ? "Loading..." : props.membersCount}</span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(245, 158, 11, 0.1)'}}><Activity size={24} style={{color: '#f59e0b'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Active Doctors</h3>
                        <span className="dna-overview-stat-number">{stats.activeDoctors.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(16, 185, 129, 0.1)'}}><DollarSign size={24} style={{color: '#10b981'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Total Revenue</h3>
                        <span className="dna-overview-stat-number">${stats.totalRevenue.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(239, 68, 68, 0.1)'}}><TrendingUp size={24} style={{color: '#ef4444'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Monthly Revenue</h3>
                        <span className="dna-overview-stat-number">${stats.monthlyRevenue.toLocaleString()}</span>
                    </div>
                </div>
            </div>

            {/* <div className="dna-overview-recent-activity">
                <div className="dna-overview-activity-header">
                    <h3>Recent Activity</h3>
                    <button className="dna-overview-view-all-btn">View All</button>
                </div>
                <ul className="dna-overview-activity-list">
                    <li className="dna-overview-activity-item">
                        <div className="dna-overview-activity-info">
                            <div className="dna-overview-activity-title">New user registration</div>
                            <div className="dna-overview-activity-time">2 hours ago</div>
                        </div>
                        <span className="dna-overview-activity-status success">Success</span>
                    </li>
                    <li className="dna-overview-activity-item">
                        <div className="dna-overview-activity-info">
                            <div className="dna-overview-activity-title">System backup completed</div>
                            <div className="dna-overview-activity-time">5 hours ago</div>
                        </div>
                        <span className="dna-overview-activity-status success">Success</span>
                    </li>
                    <li className="dna-overview-activity-item">
                        <div className="dna-overview-activity-info">
                            <div className="dna-overview-activity-title">Payment processing failed</div>
                            <div className="dna-overview-activity-time">1 day ago</div>
                        </div>
                        <span className="dna-overview-activity-status failed">Failed</span>
                    </li>
                    <li className="dna-overview-activity-item">
                        <div className="dna-overview-activity-info">
                            <div className="dna-overview-activity-title">Database maintenance</div>
                            <div className="dna-overview-activity-time">2 days ago</div>
                        </div>
                        <span className="dna-overview-activity-status pending">Pending</span>
                    </li>
                </ul>
            </div> */}
        </div>
    );
};

export default DashboardOverview;
