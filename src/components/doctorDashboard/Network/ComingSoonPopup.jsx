import React from 'react';
import { X, MessageCircle } from 'lucide-react';
import './ComingSoonPopup.css';

const ComingSoonPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="coming-soon-overlay" onClick={onClose}>
      <div className="coming-soon-modal" onClick={(e) => e.stopPropagation()}>
        <div className="coming-soon-header">
          <div className="coming-soon-icon-wrapper">
            <MessageCircle className="coming-soon-icon" />
          </div>
          <button className="coming-soon-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <div className="coming-soon-content">
          <h2 className="coming-soon-title">Coming Soon</h2>
          <p className="coming-soon-description">
            Messaging feature will be available soon. You'll be able to connect and communicate with healthcare professionals directly.
          </p>
        </div>
        
        <div className="coming-soon-footer">
          <button className="coming-soon-okay" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPopup;
