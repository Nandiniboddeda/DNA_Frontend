import { DoctorHeader } from "./DoctorHeader";
import { Outlet } from "react-router-dom";
import NavigationMenu from "./Navigation/NavigationMenu";
import DNALogo from "./Common/DNALogo";
import { useEffect, useState } from "react";
import { useFetchMemberHomePageData } from "../../api/hooks";
import { useAuth } from "../../context/AuthContext";
import '../doctorDashboard/Dashboard/Dashboard.css'
import { MobileNavBar } from "../../reusableComponents/MobileNavBar";
import useWindowSize from "../../helpers/windowSize";
import classifyEvents from "../../helpers/classifyEvents";
import { socket } from "../../socket";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Settings
} from "lucide-react";

export function DoctorLayout(){

     const {  setUpcomingEvents,
        setCurrentEvents, setPastEvents,setAccess } = useAuth()
    

      const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
      const [activeMenuItem, setActiveMenuItem] = useState('Dashboard');

      const windowSize=useWindowSize()
    
        const toggleMobileMenu = () => {
          setIsMobileMenuOpen(!isMobileMenuOpen);
        };

       const{data:homePageData}=useFetchMemberHomePageData()
        console.log("homePageData", homePageData)

        
  const handleMenuClick = (item) => {
    setActiveMenuItem(item);
    setIsMobileMenuOpen(false);


  };

  const userNavItems = [
  {
    label: "Dashboard",
    value: "/dashboard",
    icon: LayoutDashboard,
    to: "/dashboard"
  },
  {
    label: "Events",
    value: "/events",
    icon: Calendar,
    to: "/events?eventsType=currentEvents"
  },
  {
    label: "Network",
    value: "/network",
    icon: Users,
    to: "/network"
  },
  {
    label: "Settings",
    value: "/settings",
    icon: Settings,
    to: "/settings"
  }
];

  useEffect(()=>{
    setAccess(homePageData?.data?.accesses)
     setPastEvents([])
    setCurrentEvents([])
    setUpcomingEvents([])
    const {pastEvents,currentEvents,upcomingEvents}=classifyEvents(homePageData?.data?.allEvents)
    setPastEvents(pastEvents)
    setCurrentEvents(currentEvents)
    setUpcomingEvents(upcomingEvents)

   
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
  
      socket.on('connect', onConnect);
      socket.connect()
  
      return () => {
        socket.off('connect', onConnect);
        socket.off('foo', onFooEvent);
        socket.disconnect()
      };
    }, []);
      

    return(
       
        <div className="doc-dashboard-container">


            {/* Sidebar Navigation */}
                  {windowSize?.width>786?
                  <div className={`doc-dashboard-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
                    <div className="doc-dashboard-sidebar-header">
                      <div className="doc-dashboard-logo-container">
                        <DNALogo size={42} />
                        <span className="doc-dashboard-logo-text">Doctors Network Alliance</span>
                      </div>
                    </div>
                    <NavigationMenu activeItem={activeMenuItem} onItemClick={handleMenuClick} />
                  </div>:<MobileNavBar navItems={userNavItems} />}
          
                  {/* Mobile Menu Overlay */}
                  {isMobileMenuOpen && (
                    <div
                      className="mobile-menu-overlay"
                      onClick={toggleMobileMenu}
                    />
                  )}

            
            {/* Main Content Area */}
            <div className="doc-dashboard-main">
                {/* Top Header */}
                <DoctorHeader toggleMobileMenu={toggleMobileMenu} isMobileMenuOpen={isMobileMenuOpen}/>
                <main className="doc-dashboard-content">
                    <Outlet />
                </main>


            </div>
        </div>
    )
}