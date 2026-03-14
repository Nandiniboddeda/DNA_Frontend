import React, { useEffect, useState } from 'react';
import './AdminLayout.css';
import DashboardOverview from './Overview/DashboardOverview';
import UsersManagement from './Users/UsersManagement';
import RoleManagement from './Roles/RoleManagement';
import MembersManagement from './Members/MembersManagement';
import EventsManagement from './events/EventsManagement';
import SettingsManagement from './Settings/SettingsManagement';
import PaymentManagement from './Payment/PaymentManagement';

import { socket } from '../../socket';
import { AdminSideBar } from './AdminSideBar';
import { AdminHeader } from './AdminHeader';
import { MobileNavBar } from './adminMobileNavBar';
import { Outlet } from 'react-router-dom';
import { 
  FiBarChart2, 
  FiUsers, 
  FiShield, 
  FiUser,
  FiCalendar,
  FiCreditCard,
  FiSettings
} from 'react-icons/fi';
import { Socket } from 'socket.io-client';
import { useFetchHomePageData } from '../../api/hooks';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {

            const{setAccess,setActiveUsers}=useAuth()
    

    const [activeSection, setActiveSection] = useState('dashboard');
    const [navigationHistory, setNavigationHistory] = useState(['dashboard']);
    const [showLogout, setShowLogout] = useState(false);
    // const{refetchUsers}=useAdminUsers()
    const [profileClicked, setProfileClicked] = useState(false);

            const{data:homePageData,isPending:isFetchLoading}=useFetchHomePageData()
    
    
    // Track if any modal is open
    const [isAnyModalOpen, setIsAnyModalOpen] = useState(false);

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <FiBarChart2 />,accessName:"*" },
        { id: 'users', label: 'Users', icon: <FiUsers />,accessName:"users:read" },
        { id: 'roles', label: 'Role Management', icon: <FiShield />,accessName:"roles:read" },
        { id: 'members', label: 'Members', icon: <FiUser />,accessName:"members:read" },
        { id: 'events', label: 'Events', icon: <FiCalendar />,accessName:"events:read" },
        { id: 'payment', label: 'Payment', icon: <FiCreditCard />,accessName:"payments:read" },
        { id: 'settings', label: 'Settings', icon: <FiSettings />,accessName:"settings:read" }
    ];

    const handleSectionChange = (sectionId) => {
        if (sectionId !== activeSection) {
            setNavigationHistory(prev => [...prev, activeSection]);
            setActiveSection(sectionId);
        }
    };

    const handleBack = () => {
        if (navigationHistory.length > 1) {
            const newHistory = [...navigationHistory];
            const previousSection = newHistory.pop();
            setNavigationHistory(newHistory);
            setActiveSection(previousSection);
        }
    };

   

    const handleModalStateChange = (isModalOpen) => {
        console.log('AdminDashboard received modal state:', isModalOpen);
        setIsAnyModalOpen(isModalOpen);
    };

    const renderContent = () => {
        switch(activeSection) {
            case 'dashboard':
                return <DashboardOverview 
                            // membersCount={homePageData?.data?.membersCount} 
                            // isFetchLoading={isFetchLoading} 
                            // usersCount={homePageData?.data?.usersCount}
                            // activeUsers={activeUsers}
                        />;
            case 'users':
                return <UsersManagement onBack={handleBack} />;
            case 'roles':
                return <RoleManagement onBack={handleBack} />;
            case 'members':
                return <MembersManagement onBack={handleBack} onModalStateChange={handleModalStateChange} />;
            case 'events':
                return <EventsManagement onBack={handleBack} onModalStateChange={handleModalStateChange} />;
            case 'payment':
                return <PaymentManagement onBack={handleBack} />;
            case 'settings':
                return <SettingsManagement onBack={handleBack} />;
            default:
                return <DashboardOverview 
                            membersCount={homePageData?.data?.membersCount} 
                            isFetchLoading={isFetchLoading} 
                            usersCount={homePageData?.data?.usersCount}
                        />;
        }
    };

    useEffect(() => {
        socket.connect()
        socket.on("user-count", (res) => {
            console.log("coutttttt", res)
            setActiveUsers(res?.count)
        })

        return () => {
            socket.off("user-count")
            socket.disconnect()
        };
    }, []);

   useEffect(()=>{
        if(homePageData){
            setAccess(homePageData?.data?.accessList)
        }
    },[homePageData])

    useEffect(()=>{
        
       },[])

 
 

    return (
        <div className="admin-dashboard-container h-screen! w-screen! bg-amber-700! ">
            {/* Sidebar Navigation */}
            <AdminSideBar />
            {/* Main Content Area */}
            <div className="admin-dashboard-main"> 
                {/* Top Header */}
                <AdminHeader activeSection={"DashBoard"}/>
                {/* Dashboard Content */}
                <div className="admin-dashboard-content">
                    <Outlet />
                </div>
            </div>
            {/* Mobile Navigation Bar - Mobile only */}
            <MobileNavBar />
        </div>
    );
};

export default AdminDashboard;
