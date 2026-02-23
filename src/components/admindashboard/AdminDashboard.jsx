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

const AdminDashboard = () => {

    const{access,setAccess}=useAuth()

    const [activeSection, setActiveSection] = useState('dashboard');
    const [navigationHistory, setNavigationHistory] = useState(['dashboard']);
    const [showLogout, setShowLogout] = useState(false);
    const [activeUsers,setActiveUsers]=useState(0)
    // const{refetchUsers}=useAdminUsers()
    const [profileClicked, setProfileClicked] = useState(false);
    
    // Track if any modal is open
    const [isAnyModalOpen, setIsAnyModalOpen] = useState(false);

    const{data:homePageData,isPending:isFetchLoading}=useFetchHomePageData()

    console.log("Home page Data",homePageData,access) 
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊',accessName:"*" },
        { id: 'users', label: 'Users', icon: '👥',accessName:"users:read" },
        { id: 'roles', label: 'Role Management', icon: '🔐',accessName:"roles:read" },
        { id: 'members', label: 'Members', icon: '👨‍⚕️',accessName:"members:read" },
        { id: 'events', label: 'Events', icon: '📅',accessName:"events:read" },
        { id: 'payment', label: 'Payment', icon: '💳',accessName:"payments:read" },
        { id: 'settings', label: 'Settings', icon: '⚙️',accessName:"settings:read" }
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

    const handleLogout = () => {
        const confirmLogout = window.confirm('Are you sure you want to logout?');
        if (confirmLogout) {
            window.location.href = '/admin';
        }
    };

    const handleProfileClick = () => {
        setProfileClicked(!profileClicked);
        setShowLogout(!profileClicked);
    };

    const handleLogoutClick = () => {
        handleLogout();
        setProfileClicked(false);
        setShowLogout(false);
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
                return <UsersManagement onBack={handleBack} onModalStateChange={handleModalStateChange} />;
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

    useEffect(()=>{
        if(homePageData){
            setAccess(homePageData?.data?.accessList)
        }
    },[homePageData])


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
            {/* Sidebar Navigation */}
            <div className="dashboard-sidebar">
                <div className="dashboard-sidebar-header">
                    <div className="dashboard-logo-container">
                        <img src={dnaLogo} alt="DNA Network Logo" className="dna-logo-img" />
                        <span className="dashboard-logo-text">Doctors Network Alliance</span>
                    </div>
                </div>
                <nav className="dna-sidebar-nav">
                    {menuItems.map(item => (
                        hasAccess(item?.accessName)&&(<button
                            key={item.id}
                            className={`dna-nav-item ${activeSection === item.id ? 'active' : ''}`}
                            onClick={() => handleSectionChange(item.id)}
                        >
                            <span className="dna-nav-icon">{item.icon}</span>
                            <span className="dna-nav-label">{item.label}</span>
                        </button>)
                    ))}
                </nav>
            </div>

            {/* Main Content Area */}
            <div className="dashboard-main">
                {/* Top Header */}
                <header className={`dashboard-header ${isAnyModalOpen ? 'modal-open' : ''}`}>
                    {console.log('Header className:', `dashboard-header ${isAnyModalOpen ? 'modal-open' : ''}`)}
                    <div className="dashboard-header-content">
                        <div className="dashboard-header-left">
                            <h1 className="dashboard-title text-black">{activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}</h1>
                            <div className="dna-profile-container">
                                <button className="dna-profile-btn" title="Profile" onClick={handleProfileClick}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                </button>
                                {(showLogout || profileClicked) && (
                                    <button 
                                        className="dna-logout-btn-hover"
                                        onClick={handleLogoutClick}
                                    >
                                        Logout
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="dashboard-header-right">
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="dashboard-content">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
