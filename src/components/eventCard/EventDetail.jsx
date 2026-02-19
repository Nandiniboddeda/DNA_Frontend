import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign, 
  Clock, 
  Video, 
  Image as ImageIcon,
  User,
  ArrowLeft,
  Share2,
  Heart,
  Ticket
} from 'lucide-react';
import './EventDetail.css';

const EventDetail = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Mock event data - replace with actual API call
    const mockEvent = {
      _id: eventId,
      organisedBy: {
        _id: "user123",
        name: "Dr. Sarah Johnson",
        email: "sarah.johnson@medical.com",
        specialization: "Cardiology"
      },
      eventName: "International Medical Conference 2024",
      description: "Join us for the most comprehensive medical conference of the year, featuring cutting-edge research, innovative treatments, and networking opportunities with leading healthcare professionals from around the world.",
      eventLocation: "Grand Convention Center, 123 Medical Drive, New York, NY 10001",
      startDate: "2024-03-15T09:00:00.000Z",
      guests: ["Dr. Michael Chen", "Prof. Emily Rodriguez", "Dr. James Wilson", "Dr. Lisa Anderson"],
      eventMedia: {
        banner: "https://picsum.photos/seed/medical-conference/1200/400.jpg",
        trailer: "https://www.w3schools.com/html/mov_bbb.mp4"
      },
      noOfAttendees: 450,
      registrationFee: 299,
      createdAt: "2024-01-10T10:30:00.000Z",
      updatedAt: "2024-01-15T14:20:00.000Z"
    };

    // Simulate API call
    setTimeout(() => {
      setEvent(mockEvent);
      setLoading(false);
    }, 1000);
  }, [eventId]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.eventName,
        text: event.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Event link copied to clipboard!');
    }
  };

  const handleRegister = () => {
    // Implement registration logic
    alert('Registration feature coming soon!');
  };

  if (loading) {
    return (
      <div className="event-detail-loading">
        <div className="loader"></div>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="event-detail-error">
        <h2>Event Not Found</h2>
        <p>{error}</p>
        <button onClick={() => navigate('/dashboard')} className="back-btn">
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!event) {
    return null;
  }

  return (
    <div className="event-detail-container">
      {/* Header with Banner */}
      <div className="event-detail-header">
        <div className="event-banner">
          <img 
            src={event.eventMedia?.banner || 'https://picsum.photos/seed/default-event/1200/400.jpg'} 
            alt={event.eventName}
            className="banner-image"
          />
          <div className="banner-overlay">
            <button onClick={() => navigate(-1)} className="back-btn">
              <ArrowLeft size={20} />
              Back
            </button>
            <div className="banner-actions">
              <button onClick={handleShare} className="action-btn">
                <Share2 size={20} />
                Share
              </button>
              <button className="action-btn">
                <Heart size={20} />
                Save
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="event-detail-content">
        <div className="event-detail-main">
          {/* Event Title and Basic Info */}
          <div className="event-title-section">
            <h1 className="event-title">{event.eventName}</h1>
            <div className="event-meta">
              <div className="meta-item">
                <Calendar size={18} />
                <span>{formatDate(event.startDate)}</span>
              </div>
              <div className="meta-item">
                <Clock size={18} />
                <span>{formatTime(event.startDate)}</span>
              </div>
              <div className="meta-item">
                <MapPin size={18} />
                <span>{event.eventLocation}</span>
              </div>
            </div>
          </div>

          {/* Event Description */}
          <div className="event-description-section">
            <h2>About This Event</h2>
            <p className="event-description">{event.description}</p>
          </div>

          {/* Event Media Section */}
          <div className="event-media-section">
            <h2>Event Media</h2>
            {event.eventMedia?.trailer && (
              <div className="video-container">
                <h3>Event Trailer</h3>
                <video controls className="event-video">
                  <source src={event.eventMedia.trailer} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            )}
            <div className="banner-container">
              <h3>Event Banner</h3>
              <img 
                src={event.eventMedia?.banner || 'https://picsum.photos/seed/default-event/800/400.jpg'} 
                alt="Event Banner"
                className="event-banner-detail"
              />
            </div>
          </div>

          {/* Venue Information */}
          <div className="venue-section">
            <h2>Venue Information</h2>
            <div className="venue-details">
              <div className="venue-info">
                <MapPin size={24} className="venue-icon" />
                <div>
                  <h3>Location</h3>
                  <p>{event.eventLocation}</p>
                  <button className="map-btn">View on Map</button>
                </div>
              </div>
            </div>
          </div>

          {/* Special Guests */}
          {event.guests && event.guests.length > 0 && (
            <div className="guests-section">
              <h2>Special Guests</h2>
              <div className="guests-list">
                {event.guests.map((guest, index) => (
                  <div key={index} className="guest-card">
                    <div className="guest-avatar">
                      <User size={24} />
                    </div>
                    <div className="guest-info">
                      <h4>{guest}</h4>
                      <p>Guest Speaker</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Organizer Information */}
          <div className="organizer-section">
            <h2>Event Organizer</h2>
            <div className="organizer-card">
              <div className="organizer-avatar">
                <User size={32} />
              </div>
              <div className="organizer-info">
                <h3>{event.organisedBy?.name || 'Unknown Organizer'}</h3>
                <p>{event.organisedBy?.specialization || 'Event Organizer'}</p>
                <p>{event.organisedBy?.email || 'contact@event.com'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="event-detail-sidebar">
          {/* Registration Card */}
          <div className="registration-card">
            <div className="price-info">
              <DollarSign size={20} />
              <span className="price">
                {event.registrationFee === 0 ? 'Free' : `₹${event.registrationFee}`}
              </span>
            </div>
            <div className="attendee-info">
              <Users size={20} />
              <span>{event.noOfAttendees} Attendees</span>
            </div>
            <button onClick={handleRegister} className="register-btn">
              <Ticket size={20} />
              Register Now
            </button>
          </div>

          {/* Quick Info */}
          <div className="quick-info-card">
            <h3>Event Details</h3>
            <div className="info-list">
              <div className="info-item">
                <Calendar size={16} />
                <span>{formatDate(event.startDate)}</span>
              </div>
              <div className="info-item">
                <Clock size={16} />
                <span>{formatTime(event.startDate)}</span>
              </div>
              <div className="info-item">
                <MapPin size={16} />
                <span>{event.eventLocation}</span>
              </div>
              <div className="info-item">
                <Users size={16} />
                <span>{event.noOfAttendees} Attending</span>
              </div>
              <div className="info-item">
                <DollarSign size={16} />
                <span>{event.registrationFee === 0 ? 'Free Event' : `₹${event.registrationFee}`}</span>
              </div>
            </div>
          </div>

          {/* Event Stats */}
          <div className="stats-card">
            <h3>Event Statistics</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">{event.noOfAttendees}</span>
                <span className="stat-label">Attendees</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{event.guests?.length || 0}</span>
                <span className="stat-label">Guests</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{event.registrationFee === 0 ? 'Free' : `₹${event.registrationFee}`}</span>
                <span className="stat-label">Fee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
