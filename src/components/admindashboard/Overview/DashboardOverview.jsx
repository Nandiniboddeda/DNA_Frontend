import React, { useEffect, useState } from 'react';
import { Users, Stethoscope, UserCircle, Activity, DollarSign, TrendingUp } from 'lucide-react';
import './DashboardOverview.css';
import useAdminUsers from '../../../hooks/AdminHook';
import { useFetchHomePageData } from '../../../api/hooks';
import { socket } from '../../../socket';
import { useAuth } from '../../../context/AuthContext';
import { LoaderIcon } from '../../icons/Loader';

const DashboardOverview = (props) => {

        const{access,setAccess,activeUsers,setActiveUsers}=useAuth()


    // const {users, loading} = useAdminUsers();
        const{data:homePageData,isPending:isFetchLoading}=useFetchHomePageData()


    
        const stats=[
            {id:1,label:"Total Users",data:homePageData?.data?.usersCount,icon:<Users size={24} style={{color: '#dc2626'}} />},
            {id:2,label:"Active Users",data:activeUsers?.toLocaleString(),icon:<UserCircle size={24} style={{color: '#ef4444'}}/>},
            {id:3,label:"Total Doctors",data:homePageData?.data?.membersCount,icon:<Stethoscope size={24} style={{color: '#f87171'}} />},
            // {id:1,label:"Total Users",data:homePageData?.data?.usersCount,icon:<Users size={24} style={{color: '#dc2626'}} />},
            // {id:1,label:"Total Users",data:homePageData?.data?.usersCount,icon:<Users size={24} style={{color: '#dc2626'}} />},
        ]
      useEffect(()=>{
           socket.on("user-count",(res)=>{
            console.log("coutttttt",res)
            setActiveUsers(res?.count)
        })
    
        return()=>{
            socket.off("user-count")       
         }
       },[])

        useEffect(()=>{
        if(homePageData){
            setAccess(homePageData?.data?.accessList)
        }
    },[homePageData])






    return (
        <div className="dna-overview-content">
            <h2>Dashboard Overview</h2>
                <div className="dna-overview-stats-grid">
                    {stats.map(stat=>(  
                            <div className="dna-overview-stat-card">
                                <div className="dna-overview-stat-icon">
                                    {stat.icon}
                                </div>
                                <div className="dna-overview-stat-info">
                                    <h3>{stat.label}</h3>
                                    <span className="dna-overview-stat-number">
                                        {isFetchLoading ? <LoaderIcon /> : stat.data}
                                    </span>
                                </div>
                            </div>
                        
                    ))}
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
