import { DoctorHeader } from "./DoctorHeader";
import { Outlet } from "react-router-dom";
import NavigationMenu from "./Navigation/NavigationMenu";
import DNALogo from "./Common/DNALogo";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useFetchMemberHomePageData } from "../../api/hooks";
import { useAuth } from "../../context/AuthContext";
import '../doctorDashboard/Dashboard/Dashboard.css'

export function DoctorLayout(){

     const { upcomingEvents, setUpcomingEvents, currentEvents,
        setCurrentEvents, pastEvents, setPastEvents,setAccess } = useAuth()
    

      const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
      const [activeMenuItem, setActiveMenuItem] = useState('Dashboard');
    
        const toggleMobileMenu = () => {
          setIsMobileMenuOpen(!isMobileMenuOpen);
        };

       const{data:homePageData,isPending:isHomePageLoading}=useFetchMemberHomePageData()
        console.log("homePageData", homePageData)

        
  const handleMenuClick = (item) => {
    setActiveMenuItem(item);
    setIsMobileMenuOpen(false);
  };
      
  // useEffect(()=>{
  //       setAccess(homePageData?.data?.accesses)
  //       // setHomePageData

  // },[homePageData])

    return(
       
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
                  {isMobileMenuOpen && (
                    <div
                      className="mobile-menu-overlay"
                      onClick={toggleMobileMenu}
                    />
                  )}

            
            {/* Main Content Area */}
            <div className="dashboard-main">
                {/* Top Header */}
                <DoctorHeader />
                <main className="dashboard-content">
                    <Outlet />
                </main>


            </div>
        </div>
    )
}