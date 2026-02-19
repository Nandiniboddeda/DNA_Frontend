import React, { useEffect, useState } from 'react';
import { Calendar, Clock, Users, MapPin, Filter, Search, ArrowLeft, X } from 'lucide-react';
import './EventsPage.css';
import EventCard from '../../eventCard/EventCard';
import EventDetail from '../../eventCard/EventDetail';

export const EventsPage = ({ eventType, events, onBack }) => {

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filteredEvents,setFilteredEvents]=useState(events)
  const [selectedEvent, setSelectedEvent] = useState(null);
console.log("Events in Events page",events)

  const getEventTypeColor = (type) => {
    const colors = {
      conference: 'blue',
      meeting: 'green',
      workshop: 'purple',
      symposium: 'orange',
      social: 'pink'
    };
    return colors[type] || 'gray';
  };

  const getStatusColor = (status) => {
    const colors = {
      confirmed: 'green',
      tentative: 'yellow',
      completed: 'gray',
      cancelled: 'red'
    };
    return colors[status] || 'gray';
  };

  const handleEventClick = (event) => {
    console.log('handleEventClick called with event:', event);
    setSelectedEvent(event);
  };

  const handleCloseDetail = () => {
    console.log('handleCloseDetail called');
    setSelectedEvent(null);
  };

  // useEffect(()=>{
  //   setFilteredEvents(upcomingEvents?.filter(event => {
  //   const matchesSearch = event?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
  //                        event?.location?.toLowerCase()?.includes(searchTerm?.toLowerCase());
  //   const matchesFilter = filterType === 'all' || event.type === filterType;
  //   return matchesSearch && matchesFilter;
  //     }
  //   )
  // )},[upcomingEvents])


  return (
    <div className="events-container">
      {onBack && (
        <button className="events-page-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
          Back
        </button>
      )}
      <div className="events-header">
        <h1>{eventType}</h1>
        <p>Manage and view your {eventType} and appointments</p>
      </div>

      <div className="events-controls">
        <div className="search-bar">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-controls">
          <Filter className="filter-icon" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Types</option>
            <option value="conference">Conferences</option>
            <option value="meeting">Meetings</option>
            <option value="workshop">Workshops</option>
            <option value="symposium">Symposiums</option>
            <option value="social">Social</option>
          </select>
        </div>
      </div>

      <div className="events-content">
        {selectedEvent ? (
          <div className="event-detail-inline">
            <div className="inline-header">
              <button className="back-to-events-btn" onClick={handleCloseDetail}>
                <ArrowLeft size={20} />
                Back to {eventType}
              </button>
              <h2>{selectedEvent.eventName}</h2>
            </div>
            <EventDetail eventId={selectedEvent._id} />
          </div>
        ) : (
          <div className="events-grid">
            {filteredEvents.map((event) => (
              <EventCard event={event} onEventClick={handleEventClick}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
