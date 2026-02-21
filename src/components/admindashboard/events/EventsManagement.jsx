import React, { useEffect, useState } from 'react';
import CreateEvent from './CreateEvent';
import EventsList from './EventsList';
import EventDetail from '../../eventCard/EventDetail';
import './EventsManagement.css';
import { useFetchEvents,useCreateEvent, useDeleteEvent, useUpdateEvent } from '../../../api/hooks';
import { Search } from 'lucide-react';

const EventsManagement = ({ onBack, onModalStateChange }) => {

    const [events, setEvents] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const[eventData,setEventData]=useState(null);
    const[isUpdate,setIsUpdate]=useState(false)
    const[deleteEventId,setDeleteEventId]=useState(null)
    const[selectedEvent,setSelectedEvent]=useState(null)
    const[isViewingEvent,setIsViewingEvent]=useState(false)
    const[hasModalOpen, setHasModalOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');

    // Track modal state for opacity effect
    useEffect(() => {
        setHasModalOpen(showCreateModal || isViewingEvent);
        if (onModalStateChange) {
            onModalStateChange(showCreateModal || isViewingEvent);
        }
        console.log('Modal state changed:', { showCreateModal, isViewingEvent, hasModalOpen: showCreateModal || isViewingEvent });
    }, [showCreateModal, isViewingEvent, onModalStateChange]);



    const{data:eventsData,isPending:isEventsLoading}= useFetchEvents()
    const{mutate:createEvent,isPending:isCreationLoading,isSuccess:isCreateSuccess}=useCreateEvent()
    const{mutate:deleteEvent,isPending:isDeleteLoading,isSuccess:isDeleteSuccess}=useDeleteEvent()
    const{mutate:updateEvent,isPending:isUpdateLoading,isSuccess:isUpdateSuccess}=useUpdateEvent()
    
    const HandleEventCreated = async(newEvent) => {
        createEvent(newEvent)
    };

    const handleEventView = (eventId) => {
        const event = events.find(e => e._id === eventId);
        if (event) {
            setSelectedEvent(event);
            setIsViewingEvent(true);
        }
    };

    const handleEventEdit = (eventId) => {
        console.log('Edit event:', eventId);
        setIsUpdate(true)
        setEventData( events.find(event=>event._id===eventId))
        setShowCreateModal(true)
    };

    const handleBackToList = () => {
        setIsViewingEvent(false);
        setSelectedEvent(null);
    };

    const handleEventDelete = (eventId) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this event?');
        setDeleteEventId(eventId)
        if (confirmDelete) {
            // setEvents(events.filter(event => event.id !== eventId));
            // alert('Event deleted successfully!');
            deleteEvent(eventId)
        }
    };

    const handleUpdateEvent=async(newEvent)=>{
        console.log("Event Createsss",newEvent)
        updateEvent({eventId:eventData._id,body:newEvent})
    }

    useEffect(()=>{
        setEvents(eventsData?.data)
        console.log({eventsData})
    },[eventsData])
        console.log({eventsData})

    return (
        <div className={`dna-events-management-content ${hasModalOpen ? 'modal-open' : ''}`}>
            {isViewingEvent ? (
                <div>
                    <div className="dna-events-page-header">
                        <div className="dna-events-header-left">
                            <button className="dna-events-back-btn" onClick={handleBackToList}>
                                ← Back to Events
                            </button>
                            <h2>Event Details</h2>
                        </div>
                    </div>
                    <EventDetail event={selectedEvent} />
                </div>
            ) : (
                <div>
                    <div className="dna-events-page-header">
                        <div className="dna-events-header-left">
                            {onBack && (
                                <button className="dna-events-back-btn" onClick={onBack}>
                                    ← Back
                                </button>
                            )}
                            <h2>Events Management</h2>
                            <div className="dna-events-search-container">
                                <select 
                                    className="dna-events-filter-select"
                                    value={filterField}
                                    onChange={(e) => setFilterField(e.target.value)}
                                >
                                    <option value="all">All Fields</option>
                                    <option value="id">ID</option>
                                    <option value="eventName">Title</option>
                                    <option value="startDate">Date</option>
                                    <option value="startTime">Time</option>
                                    <option value="eventLocation">Location</option>
                                    <option value="status">Status</option>
                                    <option value="noOfAttendees">Attendees</option>
                                </select>
                                <div className="dna-events-search-input-wrapper">
                                    <input 
                                        type="text"
                                        className="dna-events-search-input"
                                        placeholder="Search events..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    <Search size={16} className="dna-events-search-icon" />
                                </div>
                                <button className="dna-events-search-btn">
                                    <Search size={16} />
                                </button>
                            </div>
                        </div>
                        <div className="dna-events-header-right">
                            <CreateEvent 
                                showCreateModal={showCreateModal} 
                                setShowCreateModal={setShowCreateModal} 
                                onEventCreated={HandleEventCreated} 
                                isCreationLoading={isCreationLoading}
                                isUpdateLoading={isUpdateLoading}
                                eventData={eventData} 
                                setEventData={setEventData}
                                isUpdateEvent={isUpdate}
                                handleUpdateEvent={handleUpdateEvent}
                            isCreateSuccess={isCreateSuccess}
                            isUpdateSuccess={isUpdateSuccess}
                            />
                        </div>
                    </div>
                    
                    <EventsList 
                        events={events}
                        searchTerm={searchTerm}
                        filterField={filterField}
                        setSearchTerm={setSearchTerm}
                        setFilterField={setFilterField}
                        onEventView={handleEventView}
                        onEventEdit={handleEventEdit}
                        onEventDelete={handleEventDelete}
                        isEventsLoading={isEventsLoading}
                        isDeleteLoading={isDeleteLoading}
                        deleteEventId={deleteEventId}
                    />
                </div>
            )}
        </div>
    );
};

export default EventsManagement;
