import React, { useState } from 'react';
import CreateEvent from './CreateEvent';
import EventsList from './EventsList';
import './EventsManagement.css';

const EventsManagement = ({ onBack }) => {
    const [events, setEvents] = useState([
        { id: '#E001', title: 'Medical Conference 2024', date: '2024-03-15', time: '09:00 AM', location: 'Main Hall', status: 'Upcoming', attendees: 250 },
        { id: '#E002', title: 'Doctor Training Workshop', date: '2024-03-20', time: '02:00 PM', location: 'Training Room A', status: 'Upcoming', attendees: 45 },
        { id: '#E003', title: 'Patient Awareness Seminar', date: '2024-02-28', time: '10:30 AM', location: 'Conference Room B', status: 'Ongoing', attendees: 120 },
        { id: '#E004', title: 'Health Check-up Camp', date: '2024-02-25', time: '08:00 AM', location: 'Community Center', status: 'Completed', attendees: 180 },
        { id: '#E005', title: 'Medical Equipment Expo', date: '2024-04-10', time: '11:00 AM', location: 'Exhibition Hall', status: 'Upcoming', attendees: 350 }
    ]);

    const handleEventCreated = (newEvent) => {
        setEvents([...events, newEvent]);
    };

    const handleEventView = (eventId) => {
        console.log('View event:', eventId);
    };

    const handleEventEdit = (eventId) => {
        console.log('Edit event:', eventId);
    };

    const handleEventDelete = (eventId) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this event?');
        if (confirmDelete) {
            setEvents(events.filter(event => event.id !== eventId));
            alert('Event deleted successfully!');
        }
    };

    return (
        <div className="dna-events-management-content">
            <div className="dna-events-page-header">
                <div className="dna-events-header-left">
                    {onBack && (
                        <button className="dna-events-back-btn" onClick={onBack}>
                            ← Back
                        </button>
                    )}
                    <h2>Events Management</h2>
                </div>
                <div className="dna-events-header-right">
                    <CreateEvent onEventCreated={handleEventCreated} />
                </div>
            </div>
            
            <EventsList 
                events={events}
                onEventView={handleEventView}
                onEventEdit={handleEventEdit}
                onEventDelete={handleEventDelete}
            />
        </div>
    );
};

export default EventsManagement;
