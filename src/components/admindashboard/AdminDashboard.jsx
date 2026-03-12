import React, { useEffect, useState } from 'react';
import './AdminDashboard.css';
import DashboardOverview from './Overview/DashboardOverview';
import UsersManagement from './Users/UsersManagement';
import RoleManagement from './Roles/RoleManagement';
import MembersManagement from './Members/MembersManagement';
import EventsManagement from './events/EventsManagement';
import SettingsManagement from './Settings/SettingsManagement';
import PaymentManagement from './Payment/PaymentManagement';
import dnaLogo from '../../assets/DNA logo copy.jpg.jpeg';
import useAdminUsers from '../../hooks/AdminHook';
import { useFetchHomePageData } from '../../api/hooks';
import { useAuth } from '../../context/AuthContext';
import { hasAccess } from '../../helpers/checkAccess';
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

const AdminDashboard = () => {


    const [activeSection, setActiveSection] = useState('dashboard');
    const [navigationHistory, setNavigationHistory] = useState(['dashboard']);
    const [showLogout, setShowLogout] = useState(false);
    // const{refetchUsers}=useAdminUsers()
    const [profileClicked, setProfileClicked] = useState(false);
    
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
                            membersCount={homePageData?.data?.membersCount} 
                            isFetchLoading={isFetchLoading} 
                            usersCount={homePageData?.data?.usersCount}
                            activeUsers={activeUsers}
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
    function onConnect(err) {
    //   setIsConnected(true);
      console.log("Websocket connecteddd",err)
    }

    function onDisconnect() {
    //   setIsConnected(false);
    }

    function onFooEvent(value) {
    //   setFooEvents(previous => [...previous, value]);
    }

    // socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('foo', onFooEvent);
    socket.connect()

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('foo', onFooEvent);
    };
  }, []);

 
 

    return (
        <div className="dashboard-container">
            {/* Sidebar Navigation - Desktop only */}
            <AdminSideBar />
            {/* Main Content Area */}
            <div className="dashboard-main-admin"> 
                {/* Top Header */}
                <AdminHeader activeSection={"DashBoard"}/>
                {/* Dashboard Content */}
                <div className="dashboard-content-admin">
                    <Outlet />
                </div>
            </div>
            {/* Mobile Navigation Bar - Mobile only */}
            <MobileNavBar />
        </div>
    );
};

export default AdminDashboard;
