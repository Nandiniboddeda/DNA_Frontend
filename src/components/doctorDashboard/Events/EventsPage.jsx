import React, { useEffect, useState } from 'react';
import { Calendar, Clock, Users, MapPin, Filter, Search, ArrowLeft, X } from 'lucide-react';
import './EventsPage.css';
import EventCard from '../../eventCard/EventCard';
import EventDetail from '../../eventCard/EventDetail';
import { useAuth } from '../../../context/AuthContext';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { eventsFieldNameMapping } from '../../../helpers/models';

export const EventsPage = ({ hideHeader = false }) => {

   const { upcomingEvents,currentEvents,pastEvents } = useAuth()

  const [searchTerm, setSearchTerm] = useState('');
  const[eventType,setEventType]=useState(null)
  const [filteredEvents,setFilteredEvents]=useState([])
  const [selectedEvent, setSelectedEvent] = useState(null);

  const[searchParams]=useSearchParams();
  const navigate=useNavigate()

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


  useEffect(()=>{
      if(eventType==="currentEvents") setFilteredEvents(currentEvents)
      if(eventType==="pastEvents") setFilteredEvents(pastEvents)
      if(eventType==="upcomingEvents") setFilteredEvents(upcomingEvents)
      
  },[eventType,currentEvents,pastEvents,upcomingEvents])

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
    <div className="events-container">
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

      {/* {!hideHeader && (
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
          
           <button className="back-to-events-btn" onClick={handleCloseDetail}>
                  <ArrowLeft size={20} />
                  Back to {eventsFieldNameMapping[eventType]}
                </button> 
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
