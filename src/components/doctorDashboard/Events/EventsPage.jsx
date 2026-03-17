import React, { useEffect, useState } from 'react';
import { Calendar, Clock, Users, MapPin, Filter, Search, ArrowLeft, X, History, CalendarDays } from 'lucide-react';
import './EventsPage.css';
import EventCard from '../../eventCard/EventCard';
import EventDetail from '../../eventCard/EventDetail';
import { useAuth } from '../../../context/AuthContext';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { eventsFieldNameMapping } from '../../../helpers/models';
import { useAppNavigate } from '../../../helpers/navigateHelper';

export const EventsPage = ({ hideHeader = false, searchQuery = '', selectedFilter = 'all', selectedDate = '' }) => {

   const { upcomingEvents,currentEvents,pastEvents } = useAuth()

  const[searchParams]=useSearchParams();
  const navigate=useAppNavigate()

  const[eventType,setEventType]=useState(searchParams.get("eventsType"))
  const [filteredEvents,setFilteredEvents]=useState([])
  const [selectedEvent, setSelectedEvent] = useState(null);

  // const getEventTypeColor = (type) => {
  //   const colors = {
  //     conference: 'blue',
  //     meeting: 'green',
  //     workshop: 'purple',
  //     symposium: 'orange',
  //     social: 'pink'
  //   };
  //   return colors[type] || 'gray';
  // };

  // const getStatusColor = (status) => {
  //   const colors = {
  //     confirmed: 'green',
  //     tentative: 'yellow',
  //     completed: 'gray',
  //     cancelled: 'red'
  //   };
  //   return colors[status] || 'gray';
  // };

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


  // Apply search and filters
  useEffect(() => {
    // Get events based on active tab only (tab-based search)
    let events = [];
    const currentEventType = eventType || 'currentEvents';
    if(currentEventType === "currentEvents") events = currentEvents || []
    else if(currentEventType === "pastEvents") events = pastEvents || []
    else if(currentEventType === "upcomingEvents") events = upcomingEvents || []
    else events = []
    
    // Apply search based on selected filter type within the active tab
    if (searchQuery || (selectedFilter === 'date' && selectedDate)) {
      switch(selectedFilter) {
        case 'all':
          // Search across all fields within the active tab
          events = events.filter(event => 
            event?.eventName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event?.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event?.eventLocation?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event?.date?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event?.startDate?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event?.registrationFee?.toString().includes(searchQuery)
          );
          break;
        case 'eventName':
          events = events.filter(event => 
            event?.eventName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event?.title?.toLowerCase().includes(searchQuery.toLowerCase())
          );
          break;
        case 'date':
          // Use selectedDate for date filtering
          if (selectedDate) {
            events = events.filter(event => {
              const eventDate = new Date(event?.date || event?.startDate);
              const filterDate = new Date(selectedDate);
              return eventDate.toDateString() === filterDate.toDateString();
            });
          }
          break;
        case 'location':
          events = events.filter(event => {
            const location = event?.eventLocation || '';
            return location.toLowerCase().includes(searchQuery.toLowerCase());
          });
          break;
        case 'price':
          events = events.filter(event => {
            const price = event?.registrationFee || 0;
            return price.toString().includes(searchQuery);
          });
          break;
      }
    }
    
    setFilteredEvents(events);
  }, [eventType, currentEvents, pastEvents, upcomingEvents, searchQuery, selectedFilter, selectedDate]);

  useEffect(()=>{
    if(selectedEvent){
        setSelectedEvent((prev)=>filteredEvents.find(event=>event._id===prev._id))
      }
  },[filteredEvents])
  
  useEffect(()=>{
    setEventType(searchParams.get("eventsType"))
  },[searchParams])

  console.log("filterddd eventsss",eventType,filteredEvents,{currentEvents},{upcomingEvents})

  // if(filteredEvents&&filteredEvents?.length===0){
  //   return(
  //     <div className='h-[100%] w-[100%] flex items-center justify-center'>
  //       {!hideHeader && (
  //         <button 
  //         onClick={()=>navigate(-1)}
  //         className="events-page-back-btn absolute top-0 left-0">
  //           <ArrowLeft size={20} />
  //           Back To Events
  //         </button>
  //       )}
  //       <p>There Are No Events</p>
  //     </div>
  //   )
  // }

  return (
    <div className="events-det-container">
      {/* {!hideHeader && (
        <button 
        onClick={()=>navigate(-1)}
        className="events-page-back-btn absolute top-0">
          <ArrowLeft size={20} />
          Back To Events
        </button>
      )} */}
      {/* {!hideHeader && (
        <div className="events-header">
          <h1>{eventsFieldNameMapping[eventType]}</h1>
          <p>Manage and view your {eventsFieldNameMapping[eventType]} and appointments</p>
        </div>
      )} */}

      <div className="events-content">
        {selectedEvent ? (
          <div className="event-detail-inline">
            <div className="inline-header">
              <button className="back-to-events-btn" onClick={handleCloseDetail}>
                <ArrowLeft size={20} />
                Back to {eventsFieldNameMapping[eventType]}
              </button>
              <h2>{selectedEvent.eventName}</h2>
            </div>
            <EventDetail event={selectedEvent} />
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="events-empty">
            <div className="events-empty-icon">
              {eventType === 'pastEvents' ? <History size={40} /> 
              : eventType === 'currentEvents' ? <Calendar size={40} />
              : eventType === 'upcomingEvents' ? <CalendarDays size={40} /> 
              : <Search size={45} />} 
            </div>
            <p className="events-empty-text">
              {searchQuery || (selectedFilter === 'date' && selectedDate) 
                ? 'No events match your search criteria'
                : eventType === 'currentEvents' ? 'Looks like there are no events scheduled right now.'
                : eventType === 'upcomingEvents' ? 'There are no upcoming events scheduled yet. Stay tuned!'
                : eventType === 'pastEvents' ? 'No past events yet.'
                : 'No events available.'
              }
            </p>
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
