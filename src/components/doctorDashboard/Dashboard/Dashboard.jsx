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
import { useAuth } from '../../../context/AuthContext';
import EventCarousel from '../../eventCard/EventScrolling';
import VerticalEventCard from '../../eventCard/VerticalEventCard';
import { LuLoaderCircle } from "react-icons/lu";
import { LoaderIcon } from '../../icons/Loader';
import { EventsPage } from '../Events/EventsPage';
import { socket } from '../../../socket';
import './Dashboard.css';
import DashboardSkeleton from './DashboardSkeleton';
import { useNavigate } from 'react-router-dom';
import { useAppNavigate } from '../../../helpers/navigateHelper';


const Dashboard = () => {

  const { upcomingEvents, setUpcomingEvents, currentEvents,
    setCurrentEvents, pastEvents, setPastEvents,setAccess,homePageData,setHomePageData ,isHomePageLoading} = useAuth()


  const [activeMenuItem, setActiveMenuItem] = useState('Dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [welMsgType, setWelMsgType] = useState(null)

  const navigate=useAppNavigate()


  console.log("homePageData", homePageData)

  const handleMenuClick = (item) => {
    setActiveMenuItem(item);
    setIsMobileMenuOpen(false);
  };


  useEffect(() => {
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


  }, [])
  console.log("eventsData in dashboard", { pastEvents, upcomingEvents, currentEvents })


  const statsData=[
    {id:1,label:"Total Doctors",icon:<Users size={24}/>,data:homePageData?.data?.usersCount,bgColor:"red",path:"/network?initialValue=find-doctors"},
    {id:2,label:"Total Events",icon:<Calendar size={24} />,data: homePageData?.data?.allEvents?.length,bgColor:"black",path:"/events?eventsType=currentEvents"},
    {id:3,label:"Pending Requests",icon:<FileText size={24} />,data:homePageData?.data?.pendingRequestsCount,bgColor:"white",path:"/network?initialValue=pendingRequests"}
  ]

    useEffect(() => {
    function onConnect() {
      // setIsConnected(true);
    }

    function onDisconnect() {
      // setIsConnected(false);
    }

    
    
    socket.connect()

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
    };
  }, []);


  //  socket.on("user-count",(res)=>{
  //       console.log("coutttttt",res)
  //       setActiveUsers(res?.count)
  //   })
    
  if(isHomePageLoading){
    return <DashboardSkeleton />
  }

  return (
     
        <main>
          {activeMenuItem === 'Dashboard' && (
            <div className="doc-dashboard-section">
              {/* Stats Grid */}
              <div className="stats-grid">
                <CompactProfileWidget onMenuClick={handleMenuClick} />

                {statsData.map(stats=>(
                <div className="stats-card cursor-pointer" key={stats.id} onClick={()=>navigate(stats.path)}>
                  <div className={`stats-card-icon ${stats.bgColor}`} >
                      {stats.icon}
                    </div>
                  <div className="stats-card-content">
                    <div className="stats-card-info">
                      <div className="stats-card-title">{stats.label}</div>
                      <div className="stats-card-value">
                        {(isHomePageLoading ? <LoaderIcon /> : stats.data) ?? 0}
                      </div>
                      {/*<div className="stats-card-change">
                        <span className="stats-card-change-text positive">+12%</span>
                        <span className="stats-card-change-label">from last month</span>
                      </div>*/}
                    </div>
                    
                  </div>
                </div>
                ))}

              </div>

              {/* Dashboard Grid */}
              <div className="doc-dashboard-grid">
                <div className='event-body'>
                    <div className="doc-dashboard-card-header">
                      <h3 className="doc-dashboard-card-title">Ongoing Events</h3>
                    </div>
                    <div className="doc-dashboard-card">
                          <EventCarousel events={currentEvents} />
                    </div>
              </div>
              <div className='event-body'>
                  <div className="doc-dashboard-card-header">
                    <h3 className="doc-dashboard-card-title">Upcoming Events</h3>
                  </div>
                  <div className="doc-dashboard-card">
                    <EventCarousel events={upcomingEvents} />
                  </div>
              </div>  
                
              </div>
            </div>
          )}

          {/* {activeMenuItem === 'Events' && <Events onMenuClick={handleMenuClick} />}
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
              <div className="doc-dashboard-empty-state">
                <div className="doc-dashboard-empty-icon">
                  <FileText className="doc-dashboard-empty-icon-inner" />
                </div>
                <h2 className="doc-dashboard-empty-title">{activeMenuItem}</h2>
                <p className="doc-dashboard-empty-text">This section is under development. Check back soon!</p>
              </div>
            )} */}
        </main>
    
  );
};

export default Dashboard; 