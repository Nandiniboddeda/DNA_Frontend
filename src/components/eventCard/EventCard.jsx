import React from 'react';
import './EventCard.css';
import { useAppNavigate } from '../../helpers/navigateHelper';
import { useLocation } from 'react-router-dom';

function EventCard({ event, onEventClick, carouselMode = false }) {
  const navigate = useAppNavigate();
      const location=useLocation()

  
  // Debug: Check if event data is available
  console.log('EventCard render:', event);
  
  // Handle case where event is not available
  if (!event) {
    console.error('No event data provided to EventCard');
    return <div className="event-card-error">Event data not available</div>;
  }

  const getEventStatus = (startDate, createdAt) => {
    const now = new Date();
    const eventDate = new Date(startDate);
    const created = new Date(createdAt);
    const daysLeft = Math.abs(now - eventDate) / (1000 * 60 * 60 * 24);
    console.log({daysLeft})
    if (eventDate < now) {
      return { label: 'PAST', className: 'tag-past' };
    } else if (daysLeft < 7) {
      return { label: 'IN THIS WEEk', className: 'tag-new' };
    } else {
      return { label: 'UPCOMING', className: 'tag-upcoming' };
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const status = getEventStatus(event.startDate, event.createdAt);
  const isPast = status.label === 'PAST';

  const handleCardClick = () => {
    console.log('EventCard clicked:', event);
    navigate("/eventsDetail",{
      state:{event:event,from:location.pathname}
    })
    if (onEventClick) {
      console.log('Calling onEventClick with event:', event);
      onEventClick(event);
    } else {
      console.log('Navigating to event detail page for:', event._id);
      // navigate(`/event/${event._id}`);
    }
  };

  // Carousel Mode - Full Image with Overlay
  if (carouselMode) {
    return (
      <div 
        className="event-carousel-card"
        onClick={handleCardClick}
        style={{
          backgroundImage: `url(${event?.eventMedia?.banner || 'https://placehold.net/building-800x600.png'})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="event-carousel-overlay"></div>
        
        <div className="event-carousel-tag-container">
          <span className={`event-carousel-tag ${status.className}`}>
            {status.label}
          </span>
        </div>

        <div className="event-carousel-content">
          <h2 className="event-carousel-title">{event.eventName}</h2>
          <div className="event-carousel-meta">
            <div className="event-carousel-meta-item">
              <svg className="event-carousel-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{formatDate(event.startDate)}</span>
            </div>
            
            <div className="event-carousel-meta-item">
              <svg className="event-carousel-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{event.eventLocation}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Regular Mode
  return (
    <div className={`event-card ${isPast ? 'event-card-past' : ''}`} onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="event-card-image-container">
        <img
          src={event?.eventMedia?.banner || 'https://placehold.net/building-800x600.png'}
          alt={event.eventName}
          className={`event-card-image ${isPast ? 'event-card-image-past' : ''}`}
        />
        <div className="event-card-tag-container">
          <span className={`event-card-tag ${status.className}`}>
            {status.label}
          </span>
        </div>
      </div>

      <div className="event-card-content">
        <h3 className="event-card-title">{event.eventName}</h3>
        
        {event.description && (
          <p className="event-card-description">{event.description}</p>
        )}

        <div className="event-card-details">
          <div className="event-card-detail">
            <svg className="event-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{event.eventLocation}</span>
          </div>
          
          <div className="event-card-detail">
            <svg className="event-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{formatDate(event.startDate)}</span>
          </div>

          {event.registrationFee !== undefined && (
            <div className="event-card-detail">
              <svg className="event-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{event.registrationFee === 0 ? 'Free' : `₹${event.registrationFee}`}</span>
            </div>
          )}

          {event.noOfAttendees !== undefined && (
            <div className="event-card-detail">
              <svg className="event-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>{event.noOfAttendees} Attendees</span>
            </div>
          )}
        </div>

        {event.guests && event.guests.length > 0 && (
          <div className="event-card-guests">
            <strong>Special Guests:</strong> {event.guests.join(', ')}
          </div>
        )}
      </div>
    </div>
  );
}

export default EventCard