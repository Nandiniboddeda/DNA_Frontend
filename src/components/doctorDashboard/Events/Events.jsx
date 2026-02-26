import React from 'react';
import { Calendar, ArrowLeft } from 'lucide-react';
import './Events.css';
import { Link } from 'react-router-dom';

const Events = ({ onBack, onMenuClick }) => {
  return (
    <div className="events-container">
      <div className="events-header">
        {onBack && (
          <button className="events-back-btn" onClick={onBack}>
            <ArrowLeft size={20} />
            Back
          </button>
        )}
        <h1>Events</h1>
        <p>Manage your events and appointments</p>
      </div>

      <div className="events-content">
        <div className="events-info">
          <Link to="/eventsPage?eventsType=pastEvents">
            <div className="info-card" onClick={() => onMenuClick && onMenuClick('Events > Past Events')}>
              <Calendar className="info-icon" />
              <h3>Past Events</h3>
              <p>View and manage your historical events</p>
            </div>
          </Link>

          <Link to="/eventsPage?eventsType=currentEvents">
          <div className="info-card" onClick={() => onMenuClick && onMenuClick('Events > Current Events')}>
            <Calendar className="info-icon" />
            <h3>Current Events</h3>
            <p>View and manage your current events</p>
          </div>
          </Link>

          <Link to="/eventsPage?eventsType=upcomingEvents">
            <div className="info-card" onClick={() => onMenuClick && onMenuClick('Events > Upcoming')}>
              <Calendar className="info-icon" />
              <h3>Upcoming Events</h3>
              <p>View and manage your upcoming events</p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Events;
