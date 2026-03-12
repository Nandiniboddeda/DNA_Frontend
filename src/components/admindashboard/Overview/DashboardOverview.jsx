import React, { useEffect, useState } from 'react';
import { Users, Stethoscope, UserCircle, Activity, DollarSign, TrendingUp } from 'lucide-react';
import './DashboardOverview.css';
import useAdminUsers from '../../../hooks/AdminHook';
import { useFetchHomePageData } from '../../../api/hooks';
import { socket } from '../../../socket';
import { useAuth } from '../../../context/AuthContext';

const DashboardOverview = (props) => {

        const [activeUsers,setActiveUsers]=useState(0)
        const{access,setAccess}=useAuth()


    // const {users, loading} = useAdminUsers();
        const{data:homePageData,isPending:isFetchLoading}=useFetchHomePageData()

    const [stats] = useState({
        totalUsers: 1247,
        activeUsers: 892,
        totalDoctors: 156,
        activeDoctors: 89,
        totalRevenue: 45890,
        monthlyRevenue: 12450
    });
      useEffect(()=>{
           socket.on("user-count",(res)=>{
            console.log("coutttttt",res)
            setActiveUsers(res?.count)
        })
    
        return()=>{
            socket.off("user-count")
        }
        
       },[socket])

        useEffect(()=>{
        if(homePageData){
            setAccess(homePageData?.data?.accessList)
        }
    },[homePageData])




    return (
        <div className="dna-overview-content">
            <h2>Dashboard Overview</h2>
            <div className="dna-overview-stats-grid">
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(220, 38, 38, 0.1)'}}><Users size={24} style={{color: '#dc2626'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Total Users</h3>
                        <span className="dna-overview-stat-number">
                            {isFetchLoading ? "Loading..." : homePageData?.data?.usersCount}
                        </span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(239, 68, 68, 0.1)'}}><UserCircle size={24} style={{color: '#ef4444'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Active Users</h3>
                        <span className="dna-overview-stat-number">{activeUsers?.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(248, 113, 113, 0.1)'}}><Stethoscope size={24} style={{color: '#f87171'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Total Doctors</h3>
                        <span className="dna-overview-stat-number"> {isFetchLoading ? "Loading..." : homePageData?.data?.membersCount}</span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(254, 202, 202, 0.1)'}}><Activity size={24} style={{color: '#fca5a5'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Active Doctors</h3>
                        <span className="dna-overview-stat-number">{stats.activeDoctors.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(252, 165, 165, 0.1)'}}><DollarSign size={24} style={{color: '#fca5a5'}} /></div>
                    <div className="dna-overview-stat-info">
                        <h3>Total Revenue</h3>
                        <span className="dna-overview-stat-number">${stats.totalRevenue.toLocaleString()}</span>
                    </div>
                </div>
                <div className="dna-overview-stat-card">
                    <div className="dna-overview-stat-icon" style={{background: 'rgba(220, 38, 38, 0.15)'}}><TrendingUp size={24} style={{color: '#dc2626'}} /></div>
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
