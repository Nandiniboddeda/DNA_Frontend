import { useEffect, useState } from "react";
import { welcomeMessages } from "../../helpers/models";
import NotificationIcon from "./Common/NotificationIcon";
import ProfileIcon from "./Common/ProfileIcon";
import "./DoctorHeader.css"

export function DoctorHeader(){


    const [activeMenuItem, setActiveMenuItem] = useState('Dashboard');
      const [welMsgType, setWelMsgType] = useState(null)
    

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

    return(
        <header className="dashboard-header">
          <div className="dashboard-header-content">
            <div className="dashboard-header-left">
              <h1 className="dashboard-title text-black">{activeMenuItem}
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
    )
}