import React, { useState } from 'react';
import { Calendar, ArrowLeft, Clock, CalendarDays, History } from 'lucide-react';
import './Events.css';
import { Link, useSearchParams } from 'react-router-dom';
import useWindowSize from '../../../helpers/windowSize';
import { EventsPage } from './EventsPage';

const Events = ({ onBack, onMenuClick }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const windowSize = useWindowSize();
  
  // Get active tab from URL params or default to 'currentEvents'
  const activeTab = searchParams.get('eventsType') || 'currentEvents';

  const handleTabChange = (tabType) => {
    setSearchParams({ eventsType: tabType });
    if (onMenuClick) {
      const menuMap = {
        'currentEvents': 'Events > Current Events',
        'upcomingEvents': 'Events > Upcoming Events',
        'pastEvents': 'Events > Past Events'
      };
      onMenuClick(menuMap[tabType]);
    }
  };

  return (
    <div className="events-container">
      {onBack && (
        <button className="events-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
          Back
        </button>
      )}
      
      <div className="events-header">
        <h1 className="events-title">Events</h1>
        <p className="events-subtitle">Manage your events and appointments</p>
      </div>

      <div className="events-controls">
        <div className="events-search">
          <Calendar className="events-search-icon" />
          <input
            type="text"
            placeholder="Search events..."
            className="events-search-input"
          />
        </div>
      </div>

      <div className="events-tabs">
        <button
          className={`events-tab ${activeTab === 'pastEvents' ? 'active' : ''}`}
          onClick={() => handleTabChange('pastEvents')}
        >
          <History size={18} />
          {windowSize.width >= 500 && <span>Past Events</span>}
        </button>
        <button
          className={`events-tab ${activeTab === 'currentEvents' ? 'active' : ''}`}
          onClick={() => handleTabChange('currentEvents')}
        >
          <Calendar size={18} />
          {windowSize.width >= 500 && <span>Current Events</span>}
        </button>
        <button
          className={`events-tab ${activeTab === 'upcomingEvents' ? 'active' : ''}`}
          onClick={() => handleTabChange('upcomingEvents')}
        >
          <CalendarDays size={18} />
          {windowSize.width >= 500 && <span>Upcoming Events</span>}
        </button>
        
      </div>

      <div className="events-content">
        <EventsPage hideHeader={true} />
      </div>
    </div>
  );
};

export default Events;

