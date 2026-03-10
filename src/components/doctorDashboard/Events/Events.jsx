import React, { useState } from 'react';
import { Calendar, ArrowLeft, Clock, CalendarDays, History, Search, Filter, X } from 'lucide-react';
import './Events.css';
import { Link, useSearchParams } from 'react-router-dom';
import useWindowSize from '../../../helpers/windowSize';
import { EventsPage } from './EventsPage';

const Events = ({ onBack, onMenuClick }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const windowSize = useWindowSize();
  
  // Get active tab from URL params or default to 'currentEvents'
  const activeTab = searchParams.get('eventsType') || 'currentEvents';

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');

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

  const handleFilterChange = (value) => {
    setSelectedFilter(value);
    // Clear date when changing filter type
    if (value !== 'date') {
      setSelectedDate('');
    }
  };

  // Get search placeholder based on selected filter
  const getSearchPlaceholder = () => {
    switch(selectedFilter) {
      case 'eventName':
        return 'Search by event name...';
      case 'date':
        return '';
      case 'location':
        return 'Search by location...';
      case 'price':
        return 'Search by price...';
      case 'all':
      default:
        return 'Search all events...';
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
      
      <div className="events-header-row">
        <div className="events-header-text">
          <h1 className="events-title">Events</h1>
          <p className="events-subtitle">Manage your events and appointments</p>
        </div>
        
        <div className="events-search-section">
          <div className="events-search">
            <Search className="events-search-icon" />
            {selectedFilter === 'date' ? (
              <input
                type="date"
                className="events-search-input"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            ) : (
              <input
                type="text"
                placeholder={getSearchPlaceholder()}
                className="events-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            )}
          </div>
          <select 
            className="events-filter-dropdown"
            value={selectedFilter}
            onChange={(e) => handleFilterChange(e.target.value)}
          >
            <option value="all">All</option>
            <option value="eventName">Event Name</option>
            <option value="date">Date</option>
            <option value="location">Location</option>
            <option value="price">Price</option>
          </select>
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
        <EventsPage hideHeader={true} searchQuery={searchQuery} selectedFilter={selectedFilter} selectedDate={selectedDate} />
      </div>
    </div>
  );
};

export default Events;

