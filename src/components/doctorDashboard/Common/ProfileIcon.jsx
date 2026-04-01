import React, { useState, useRef, useEffect } from 'react';
import { User, LogOut, Eye, Settings } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import './ProfileIcon.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAppNavigate } from '../../../helpers/navigateHelper';
import AuthWarning from '../../../reusableComponents/AuthWarningPopUp';
import LogoutPopUp from '../../../reusableComponents/LogoutPopUp';
import { trackActivity } from '../../../helpers/activityTracker';

const ProfileIcon = ({ onMenuClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const[isLogout,setIsLogout]=useState(false)
  const dropdownRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate=useAppNavigate()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async() => {
    trackActivity('logout', user?.email);
    await logout();
    setIsOpen(false);
    setIsLogout(false)
  };

  const handleEditProfile = () => {
    // if (onMenuClick) {
    //   onMenuClick('Settings > Profile');
    // }
    setIsOpen(false);
  };

  const handleSettings = () => {
    console.log('Opening settings...');
    setIsOpen(false);
  };

  return (
    <div className="profile-icon-container" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="profile-button"
      >
        {user?.profileImage ? (
          <img
            src={user.profileImage}
            alt="Profile"
            className="profile-avatar"
          />
        ) : (
          <div className="profile-avatar-placeholder">
            <User className="w-6 h-6 text-white" />
          </div>
        )}
        <span className="profile-name">
          {user?.fullName || user?.email || 'User'}
        </span>
        <svg
          className={`profile-dropdown-arrow ${isOpen ? 'open' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="profile-dropdown">
          <div className="profile-dropdown-header">
            <p className="profile-dropdown-name">{user?.fullName || 'User'}</p>
            <p className="profile-dropdown-email">{user?.email || 'user@example.com'}</p>
          </div>
          
          <button
            onClick={handleEditProfile}
            className="profile-dropdown-item"
          >
            <Eye className="profile-dropdown-item-icon" />
            <Link to="/profile"><span>View Profile</span></Link>
          </button>
          
                 
          <div className="profile-dropdown-divider"></div>
          
          <button
            onClick={()=>setIsLogout(true)}
            className="profile-dropdown-item logout"
          >
            <LogOut className="profile-dropdown-item-icon" />
            <span>Logout</span>
          </button>
        </div>
      )}
      
        <LogoutPopUp label={"Are you sure you want To signout?"} buttonText={"Sure"} handleClick={handleLogout} isOpen={isLogout} setIsOpen={setIsLogout}/>
      
    </div>
  );
};

export default ProfileIcon;
