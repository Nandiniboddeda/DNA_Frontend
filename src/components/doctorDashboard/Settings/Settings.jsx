import React, { useState } from 'react';
import { User, Shield, Bell, Lock, ArrowLeft, X } from 'lucide-react';
import './Settings.css';
import { Link, useNavigate } from 'react-router-dom';
import ComingPopUp from '../../../reusableComponents/ComingPopUp';
import {useAuth} from "../../../context/AuthContext"
import { useAppNavigate } from '../../../helpers/navigateHelper';
import LogoutPopUp from '../../../reusableComponents/LogoutPopUp';

const Settings = ({ onBack,onMenuClick }) => {
  const [showPopup, setShowPopup] = useState(false);
  const[isLogout,setIsLogout]=useState(false)
  const{logout}=useAuth()
  const navigate=useAppNavigate()

  const handleCardClick = () => {
    setShowPopup(true);
  };

  const handleProfileCardClick = () => {
    navigate("/profile")
    if (onMenuClick) {
      onMenuClick('Settings > Profile');
    } 
  };
  const handleClosePopup = (e) => {
    if (e) e.stopPropagation();
    setShowPopup(false);
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        {onBack && (
          <button className="settings-back-btn" onClick={onBack}>
            <ArrowLeft size={20} />
            Back
          </button>
        )}
        <p>Manage your account settings and preferences</p>
      </div>

      <div className="settings-content">
        <div className="settings-info">
          
          
              <div className="settings-info-card" onClick={handleProfileCardClick}>
                <User className="settings-info-icon" />
                <h3>Profile</h3>
              </div> 
       
          
          <div className="settings-info-card" onClick={handleCardClick}>
            <Shield className="settings-info-icon" />
            <h3>Privacy</h3>
          </div>
          
          <div className="settings-info-card" onClick={handleCardClick}>
            <Bell className="settings-info-icon" />
            <h3>Notifications</h3>
          </div>
          
          <div className="settings-info-card" onClick={handleCardClick}>
            <Lock className="settings-info-icon" />
            <h3>Security</h3>
          </div>
        </div>

        {showPopup && (
         <ComingPopUp handleClosePopup={handleClosePopup} />
        )}
      </div>
      <button 
      className='w-full md:w-[50%] md:ml-[25%]! rounded-sm! py-4! mt-5! bg-red-700! text-white!'
      onClick={()=>setIsLogout(true)}
      >Logout</button>
        <LogoutPopUp label={"Are you sure you want To signout?"} buttonText={"Sure"} handleClick={()=> logout()} isOpen={isLogout} setIsOpen={setIsLogout}/>
    </div>
  );
};

export default Settings;
