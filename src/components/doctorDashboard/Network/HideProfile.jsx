import React from 'react';
import { Lock } from 'lucide-react';
import './NetworkProfileView.css';

const HideProfile = ({ connectionStatus, onClose }) => {
  return (
    <div className="network-lock-overlay">
              {/* Animated floating particles */}
              <div className="network-lock-particles">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className={`network-lock-particle network-lock-particle--${i + 1}`} />
                ))}
              </div>
    
              <div className="network-lock-modal">
                {/* Animated lock icon */}
                <div className="network-lock-icon-wrapper">
                  <div className="network-lock-icon-ring network-lock-icon-ring--outer" />
                  <div className="network-lock-icon-ring network-lock-icon-ring--inner" />
                  <div className="network-lock-icon-center">
                    <Lock size={36} strokeWidth={2} />
                  </div>
                </div>
    
                <h2 className="network-lock-heading">Profile Locked</h2>
    
                <p className="network-lock-subtext">
                  {connectionStatus === 'pending'
                    ? 'Your connection request is pending approval. Once accepted, you\'ll have full access to this profile.'
                    : 'You are not connected with this doctor yet. Send a connection request to view their full profile.'}
                </p>
    
                {/* Status badge */}
                <div className={`w ${connectionStatus === 'pending' ? 'pending' : 'not-connected'}`}>
                  <span className="network-lock-status-dot" />
                  {connectionStatus === 'pending' ? 'Request Pending' : 'Not Connected'}
                </div>
    
                {/* Back to Doctors Button */}
                <button className="network-lock-back-btn" onClick={onClose}>
                  <span className="network-lock-back-btn-icon">←</span>
                  <span className="network-lock-back-btn-text">Back to Doctors</span>
                </button>
    
                {/* Decorative card strips below */}
                
              </div>
            </div>
  )
}

export default HideProfile