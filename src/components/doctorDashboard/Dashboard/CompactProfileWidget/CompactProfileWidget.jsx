import React, { useContext } from 'react';
import { AuthContext } from "../../../../context/AuthContext";
import { User, TrendingUp } from 'lucide-react';
import './CompactProfileWidget.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAppNavigate } from '../../../../helpers/navigateHelper';

const CompactProfileWidget = ({ onMenuClick }) => {
  const { user } = useContext(AuthContext);
  const navigate=useAppNavigate();

  const calculateProfileCompletion = () => {
    if (!user) return { percentage: 0, filledFields: 0, totalFields: 12 };

    const fields = [
      user.fullName,
      user.email,
      user.phone,
      user.bio, // Changed from professionalSummary
      user.designation, // Changed from professionalTitle
      user.hospitalName, // Changed from workingHospital
      user.profile?.yearsOfExperience, // Changed from yearsOfExperience
      user.profileImage,
      user.profile?.experience?.length > 0, // Changed from experience
      user.profile?.education?.length > 0, // Changed from education
      user.profile?.achievements?.length > 0, // Changed from achievements
      user.profile?.mediaUpload?.length > 0 // Added media upload as certifications equivalent
    ];

    const filledFields = fields.filter(field => field && field !== '').length;
    const totalFields = fields.length;
    const percentage = Math.round((filledFields / totalFields) * 100);

    return { percentage, filledFields, totalFields };
  };

  const { percentage, filledFields, totalFields } = calculateProfileCompletion();

  const getCompletionColor = () => {
    if (percentage === 100) return '#22c55e'; // Brighter green for 100%
    if (percentage >= 75) return '#f0c02fff';
    if (percentage >= 50) return '#ed1c0dff';
    return '#f59e0b';
  };

  function handleNavigate(){
      if(percentage===100){
        navigate("/profile")
      }
      else{
        navigate("/edit-profile")
      }
  }

  return ( 
    <div className="compact-profile-widget rounded-sm! cursor-pointer" onClick={handleNavigate}> 
      {percentage<100?<h3 className="profile-widget-title">Update profile status</h3>:<h3 className="profile-widget-title">Profile</h3>}

      <div className='main-widget-body' >
        <div className="widget-header">
          <button className="profile-section" style={{ cursor: 'pointer', background: 'none', border: 'none', padding: 0, width: '100%', textAlign: 'left' }}>
            <div className="profile-avatar">
              {user?.profileImage ? (
                <img src={user.profileImage} alt="Profile" className="avatar-image" />
              ) : (
                <div className="avatar-placeholder">
                  <User size={20} />
                </div>
              )}
              <div className="avatar-progress" style={{ 
                background: `conic-gradient(${getCompletionColor()} ${percentage * 3.6}deg, #e5e7eb 0deg)` 
              }}></div>
            </div>
            
            <div className="profile-info">
              <div className="profile-name">
                {user?.fullName || 'Your Name'}
              </div>
              <div className="profile-designation">
                {user?.designation || 'Add your designation'}
              </div>
            </div>
          </button>
          
        </div>
        
        <div className="progress-section">
          <div className="completion-info">
            <div className="percentage-badge" style={{ backgroundColor: getCompletionColor() }}>
              {percentage}%
            </div>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${percentage}%`,
                backgroundColor: getCompletionColor()
              }}
            ></div>
          </div>
        </div>
      

      </div>
    </div>
  );
};

export default CompactProfileWidget;
