import { useEffect, useState } from "react";
import { welcomeMessages } from "../../helpers/models";
import NotificationIcon from "./Common/NotificationIcon";
import ProfileIcon from "./Common/ProfileIcon";
import "./DoctorHeader.css"
import { useAuth } from "../../context/AuthContext";
import { useFetchMemberHomePageData } from "../../api/hooks";
import { Menu, X } from "lucide-react";
import DNALogo from "../../assets/dnalogo.png";
import { Link, useLocation } from "react-router-dom";
import useWindowSize from "../../helpers/windowSize";

export function DoctorHeader({toggleMobileMenu,isMobileMenuOpen}){


      const [welMsgType, setWelMsgType] = useState(null)

      const{activeMenuItem,setActiveMenuItem,setHomePageData,setAccess,setIsHomePageLoading}=useAuth()

      const{data:userHomeData,isPending}=useFetchMemberHomePageData()
      const location=useLocation();
      const handleMenuClick = (item) => {
      setActiveMenuItem(item);
      setIsMobileMenuOpen(false);
  };
    
    useEffect(()=>{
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
    },[])


    useEffect(()=>{
      console.log({userHomeData})
      setHomePageData(userHomeData)
      setAccess(userHomeData?.data?.accesses)
      setIsHomePageLoading(isPending)
    },[userHomeData])

    
  function getPageName(){
          console.log({location})
          const pathname=location.pathname
          return pathname.slice(1,2).toLocaleUpperCase()+pathname.slice(2,pathname.length)
  }

    return(
        <header className="doc-dashboard-header">
          
                      {/* Mobile Menu Toggle */}
            {/* <button
                    className="mobile-menu-toggle"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                    style={{left:isMobileMenuOpen?"270px":"10px"}}
                  >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>    */}
          <div className="doc-dashboard-header-content">
            <div className="doc-dashboard-header-left">
             {useWindowSize().width>768? <h1 className="dashboard-title text-black">{getPageName()}</h1>              
              :<img 
                src={DNALogo} 
                className="dna-logo-header" 
                onClick={(e)=>{
                  e.preventDefault()
                  window.location.href("https://dev.dna.mba/");
                  }}>
                </img>}
              <p className="dashboard-subtitle">
                {welcomeMessages[welMsgType]}
              </p>
            </div>

            <div className="doc-dashboard-header-right">
              <NotificationIcon />
              <ProfileIcon onMenuClick={handleMenuClick} />
            </div>
          </div>
        </header>
    )
}