import React, { useEffect, useState } from 'react';
import DNALogo from '../Common/DNALogo';
import ProfileIcon from '../Common/ProfileIcon';
import NotificationIcon from '../Common/NotificationIcon';
import NavigationMenu from '../Navigation/NavigationMenu';
import Events from '../Events/Events';
import Network from '../Network/Network';
import Settings from '../Settings/Settings';
import Profile from '../Settings/Profile/Profile';
import ViewProfile from '../Settings/Profile/ViewProfile';
import Privacy from '../Settings/Privacy/Privacy';
import Notifications from '../Settings/Notifications/Notifications';
import Security from '../Settings/Security/Security';
import CompactProfileWidget from './CompactProfileWidget/CompactProfileWidget';
import { FileText, Menu, X, Users, Calendar, User, Settings as SettingsIcon, Loader } from 'lucide-react';
import './Dashboard.css';
import { useFetchMemberHomePageData, useGetAllEvents, useGetAllUsersInUserDashboard } from '../../../api/hooks';
import { useContext } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { getEventStatus } from '../../../helpers/eventHelpers';
import EventCarousel from '../../eventCard/EventScrolling';
import VerticalEventCard from '../../eventCard/VerticalEventCard';
import { LuLoaderCircle } from "react-icons/lu";
import { LoaderIcon } from '../../icons/Loader';
import { EventsPage } from '../Events/EventsPage';
import useUserHook from '../../../hooks/UserHook';
import { welcomeMessages } from '../../../helpers/models';
import { socket } from '../../../socket';


const Dashboard = () => {

  const { upcomingEvents, setUpcomingEvents, currentEvents,
    setCurrentEvents, pastEvents, setPastEvents,setAccess } = useAuth()


  const [activeMenuItem, setActiveMenuItem] = useState('Dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [welMsgType, setWelMsgType] = useState(null)


  const{data:homePageData,isPending:isHomePageLoading}=useFetchMemberHomePageData()
  console.log("homePageData", homePageData)

  const handleMenuClick = (item) => {
    setActiveMenuItem(item);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {

    setAccess(homePageData?.data?.accesses)
    const now = new Date().toLocaleTimeString("en-In", {

      hour: "2-digit",
      // minute:"2-digit",
      hour12: false

    });
    console.log("nowwwwwwww", now)
    if (4 <= now && now < 12) {
      setWelMsgType("morning")
    }
    else if (12 <= now && now < 16) {
      setWelMsgType("afternoon")
    }
    else if (16 <= now && now < 19) {
      setWelMsgType("evening")
    }
    else {
      setWelMsgType("night")
    }
    console.log("now time", now)

    setPastEvents([])
    setCurrentEvents([])
    setUpcomingEvents([])
    homePageData?.data?.allEvents?.length > 0 && homePageData?.data?.allEvents?.forEach(event => {
      console.log("event in all events", event)
      switch (getEventStatus(event.startDate)) {
        case "Completed":
          setPastEvents(prev => [...prev, event])
          break;
        case "Ongoing":
          setCurrentEvents(prev => [...prev, event])
          break;
        case "Upcoming":
          setUpcomingEvents(prev => [...prev, event])
          break;
      }
    });

  }, [homePageData])
  console.log("eventsData in dashboard", { pastEvents, upcomingEvents, currentEvents })


    useEffect(() => {
    function onConnect() {
      // setIsConnected(true);
    }

    function onDisconnect() {
      // setIsConnected(false);
    }

    function onFooEvent(value) {
      // setFooEvents(previous => [...previous, value]);
    }
    
    socket.connect()

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('foo', onFooEvent);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('foo', onFooEvent);
    };
  }, []);


  //  socket.on("user-count",(res)=>{
  //       console.log("coutttttt",res)
  //       setActiveUsers(res?.count)
  //   })
    
 
 

  return (
    <div className="dashboard-container">
      {/* Mobile Menu Toggle */}
      <button
        className="mobile-menu-toggle"
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Navigation */}
      <div className={`dashboard-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="dashboard-sidebar-header">
          <div className="dashboard-logo-container">
            <DNALogo size={42} />
            <span className="dashboard-logo-text">Doctors Network Alliance</span>
          </div>
        </div>
        <NavigationMenu activeItem={activeMenuItem} onItemClick={handleMenuClick} />
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={toggleMobileMenu}
      />

      {/* Main Content Area */}
      <div className="dashboard-main">
        {/* Top Header */}
        <header className="dashboard-header">
          <div className="dashboard-header-content">
            <div className="dashboard-header-left">
              <h1 className="dashboard-title">{activeMenuItem}
              </h1>              
              <p className="dashboard-subtitle">
                {welcomeMessages[welMsgType]}
              </p>
            </div>

            <div className="dashboard-header-right">
              <NotificationIcon />
              <ProfileIcon onMenuClick={handleMenuClick} />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="dashboard-content">
          {activeMenuItem === 'Dashboard' && (
            <div className="dashboard-section">
              {/* Stats Grid */}
              <div className="stats-grid">
                <CompactProfileWidget onMenuClick={handleMenuClick} />

                <div className="stats-card">
                  <div className="stats-card-content">
                    <div className="stats-card-info">
                      <div className="stats-card-title">Total Doctors</div>
                      <div className="stats-card-value">
                        {(isHomePageLoading ? <LoaderIcon /> : homePageData?.data?.usersCount) ?? 0}
                      </div>
                      {/*<div className="stats-card-change">
                        <span className="stats-card-change-text positive">+12%</span>
                        <span className="stats-card-change-label">from last month</span>
                      </div>*/}
                    </div>
                    <div className="stats-card-icon red">
                      <Users size={24} />
                    </div>
                  </div>
                </div>

                <div className="stats-card">
                  <div className="stats-card-content">
                    <div className="stats-card-info">
                      <div className="stats-card-title">Total Events</div>
                      <div className="stats-card-value">{(isHomePageLoading ? <LoaderIcon /> : homePageData?.data?.allEvents?.length) ?? 0}</div>
                      {/*<div className="stats-card-change">
                        <span className="stats-card-change-text positive">+8%</span>
                        <span className="stats-card-change-label">from yesterday</span>
                      </div>*/}
                    </div>
                    <div className="stats-card-icon black">
                      <Calendar size={24} />
                    </div>
                  </div>
                </div>

                <div className="stats-card">
                  <div className="stats-card-content">
                    <div className="stats-card-info">
                      <div className="stats-card-title">Pending Requests</div>
                      <div className="stats-card-value">
                     {(isHomePageLoading ? <LoaderIcon /> : homePageData?.data?.pendingRequestsCount) ?? 0}
                      </div>
                      {/*<div className="stats-card-change">
                        <span className="stats-card-change-text negative">-2</span>
                        <span className="stats-card-change-label">from last week</span>
                      </div>*/}
                    </div>
                    <div className="stats-card-icon white">
                      <FileText size={24} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard Grid */}
              <div className="dashboard-grid">
                <div className='event-body'>
                    <div className="dashboard-card-header">
                      <h3 className="dashboard-card-title">Ongoing Events</h3>
                    </div>
                    <div className="dashboard-card">
                          <EventCarousel events={currentEvents} />
                    </div>
              </div>
              <div className='event-body'>
                  <div className="dashboard-card-header">
                    <h3 className="dashboard-card-title">Upcoming Events</h3>
                  </div>
                  <div className="dashboard-card">
                    <EventCarousel events={upcomingEvents} />
                  </div>
              </div>  
                
              </div>
            </div>
          )}

          {activeMenuItem === 'Events' && <Events onMenuClick={handleMenuClick} />}
          {activeMenuItem === 'Events > Upcoming' && <EventsPage eventType={"Upcoming"} events={upcomingEvents} />}
          {activeMenuItem === 'Events > Past Events' && <EventsPage eventType={"Past"} events={pastEvents} />}
          {activeMenuItem === 'Events > Current Events' && <EventsPage eventType={"Current"} events={currentEvents} />}
          {activeMenuItem === 'Network' && <Network />}
          {activeMenuItem === 'Network > Connections' && <Network initialTab="connections" />}
          {activeMenuItem === 'Network > Find Doctors' && <Network initialTab="find-doctors" />}
          {activeMenuItem === 'Network > Pending Requests' && <Network initialTab="pendingRequests" />}
          {activeMenuItem === 'Network > Request Received' && <Network initialTab="requestReceived" />}
          {activeMenuItem === 'Settings' && <Settings onMenuClick={handleMenuClick}  />}
          {activeMenuItem === 'Settings > Profile' && <ViewProfile onMenuClick={handleMenuClick} />}
          {activeMenuItem === 'Settings > Edit Profile' && <Profile onMenuClick={handleMenuClick} />}
          {activeMenuItem === 'Settings > View Profile' && <ViewProfile onMenuClick={handleMenuClick} />}
          {activeMenuItem === 'Settings > Privacy' && <Privacy />}
          {activeMenuItem === 'Settings > Notifications' && <Notifications />}
          {activeMenuItem === 'Settings > Security' && <Security />}

          {activeMenuItem !== 'Dashboard' &&
            !activeMenuItem.startsWith('Events') &&
            !activeMenuItem.startsWith('Network') &&
            !activeMenuItem.startsWith('Settings') && (
              <div className="dashboard-empty-state">
                <div className="dashboard-empty-icon">
                  <FileText className="dashboard-empty-icon-inner" />
                </div>
                <h2 className="dashboard-empty-title">{activeMenuItem}</h2>
                <p className="dashboard-empty-text">This section is under development. Check back soon!</p>
              </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;