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
      

    return(
       
        <div className="doc-dashboard-container">


            {/* Sidebar Navigation */}
                  {windowSize?.width>786?<div className={`dashboard-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
                    <div className="doc-dashboard-sidebar-header">
                      <div className="doc-dashboard-logo-container">
                        <DNALogo size={42} />
                        <span className="doc-dashboard-logo-text">Doctors Network Alliance</span>
                      </div>
                    </div>
                    <NavigationMenu activeItem={activeMenuItem} onItemClick={handleMenuClick} />
                  </div>:<MobileNavBar />}
          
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