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
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings,
  Shield,
  User,
  CreditCard,
} from 'lucide-react';
import { Socket } from 'socket.io-client';
import { useFetchHomePageData } from '../../api/hooks';
import { useAuth } from '../../context/AuthContext';
import useWindowSize from '../../helpers/windowSize';
import { MobileNavBar } from '../../reusableComponents/MobileNavBar';

const AdminDashboard = () => {

    const{setAccess}=useAuth()

    const [activeSection, setActiveSection] = useState('dashboard');
    const [navigationHistory, setNavigationHistory] = useState(['dashboard']);
    const [showLogout, setShowLogout] = useState(false);
    // const{refetchUsers}=useAdminUsers()
    const [profileClicked, setProfileClicked] = useState(false);

    const{data:homePageData,isPending:isFetchLoading}=useFetchHomePageData()
    const windowSize=useWindowSize()
    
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

 const adminNavItems = [
  {
    label: "Dashboard",
    value: "/admin/dashboard",
    icon: LayoutDashboard,
    to: "/admin/dashboard"
  },
  {
    label: "Users",
    value: "/admin/users",
    icon: Users,
    to: "/admin/users"
  },
  {
    label: "Roles",
    value: "/admin/rolemanagement",
    icon: Shield,
    to: "/admin/rolemanagement"
  },
  {
    label: "Members",
    value: "/admin/members",
    icon: User,
    to: "/admin/members"
  },
  {
    label: "Events",
    value: "/admin/events",
    icon: Calendar,
    to: "/admin/events"
  },
  {
    label: "Payments",
    value: "/admin/payments",
    icon: CreditCard,
    to: "/admin/payments"
  },
  {
    label: "Settings",
    value: "/admin/settings",
    icon: Settings,
    to: "/admin/settings"
  }
];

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

    socket.on('connect', onConnect);
    socket.connect()

    return () => {
      socket.off('connect', onConnect);
      socket.off('foo', onFooEvent);
      socket.disconnect()
    };
  }, []);

   useEffect(()=>{
        if(homePageData){
            setAccess(homePageData?.data?.accessList)
        }
    },[homePageData])


    return (
        <div className="admin-dashboard-container">
            {/* Sidebar Navigation */}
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
            <MobileNavBar navItems={adminNavItems} navTop='15vh'/>
        </div>
    );
};

export default AdminDashboard;
