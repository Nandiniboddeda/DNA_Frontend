import React from 'react';
import './VerticalEventCard.css';

export default function VerticalEventCard({ event }) {
  const getStatusClass = (startDate, createdAt) => {
    const now = new Date();
    const eventDate = new Date(startDate);
    const created = new Date(createdAt);
    const daysSinceCreated = (now - created) / (1000 * 60 * 60 * 24);
    
    if (eventDate < now) {
      return { label: 'Past', className: 'status-past' };
    } else if (daysSinceCreated <= 7) {
      return { label: 'New', className: 'status-new' };
    } else {
      return { label: 'Upcoming', className: 'status-upcoming' };
    }
  };

  const formatTime = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    } catch {
      return dateString;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getInitials = (name) => {
    if (!name) return 'E';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const status = getStatusClass(event.startDate, event.createdAt);

  return (
    <div className="event-attendee-card">
      <div className="event-attendee-card-content">
        <div className="event-attendee-avatar">
          <div className="avatar-circle">
            {getInitials(event.eventName)}
          </div>
        </div>

        <div className="event-attendee-details">
          <h4 className="event-attendee-name">{event.eventName}</h4>
          <p className="event-attendee-info">
            <span className="info-item">
              <svg className="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {event.eventLocation}
            </span>
          </p>
          {event.description && (
            <p className="event-attendee-description">{event.description}</p>
          )}
          <div className="event-attendee-extra-info">
            {event.guests && event.guests.length > 0 && (
              <span className="extra-info-item">
                <svg className="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Guests: {event.guests.join(', ')}
              </span>
            )}
            {event.noOfAttendees !== undefined && (
              <span className="extra-info-item">
                <svg className="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {event.noOfAttendees} Attendees
              </span>
            )}
            {event.registrationFee !== undefined && (
              <span className="extra-info-item">
                <svg className="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {event.registrationFee === 0 ? 'Free' : `₹${event.registrationFee}`}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="event-attendee-meta">
        <div className="event-attendee-date">{formatDate(event.startDate)}</div>
        <div className="event-attendee-time">{formatTime(event.startDate)}</div>
        <div className={`event-attendee-status ${status.className}`}>
          {status.label}
        </div>
      </div>
    </div>
  );
}