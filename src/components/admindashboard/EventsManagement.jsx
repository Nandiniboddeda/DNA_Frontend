import React, { useState } from 'react';
import './EventsManagement.css';

const EventsManagement = ({ onBack }) => {
    const [events] = useState([
        { id: '#E001', title: 'Medical Conference 2024', date: '2024-03-15', time: '09:00 AM', location: 'Main Hall', status: 'Upcoming', attendees: 250 },
        { id: '#E002', title: 'Doctor Training Workshop', date: '2024-03-20', time: '02:00 PM', location: 'Training Room A', status: 'Upcoming', attendees: 45 },
        { id: '#E003', title: 'Patient Awareness Seminar', date: '2024-02-28', time: '10:30 AM', location: 'Conference Room B', status: 'Ongoing', attendees: 120 },
        { id: '#E004', title: 'Health Check-up Camp', date: '2024-02-25', time: '08:00 AM', location: 'Community Center', status: 'Completed', attendees: 180 },
        { id: '#E005', title: 'Medical Equipment Expo', date: '2024-04-10', time: '11:00 AM', location: 'Exhibition Hall', status: 'Upcoming', attendees: 350 }
    ]);

    const handleView = (eventId) => {
        console.log('View event:', eventId);
    };

    const handleEdit = (eventId) => {
        console.log('Edit event:', eventId);
    };

    const handleDelete = (eventId) => {
        console.log('Delete event:', eventId);
    };

    return (
        <div className="dna-events-content">
            <div className="dna-page-header">
                {onBack && (
                    <button className="dna-back-btn" onClick={onBack}>
                        ← Back
                    </button>
                )}
                <h2>Events Management</h2>
            </div>
            <div className="dna-table-container">
                <table className="dna-data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Attendees</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map(event => (
                            <tr key={event.id}>
                                <td>{event.id}</td>
                                <td>{event.title}</td>
                                <td>{event.date}</td>
                                <td>{event.time}</td>
                                <td>{event.location}</td>
                                <td>
                                    <span className={`dna-status ${event.status.toLowerCase()}`}>
                                        {event.status}
                                    </span>
                                </td>
                                <td>{event.attendees}</td>
                                <td>
                                    <button 
                                        className="dna-action-btn"
                                        onClick={() => handleView(event.id)}
                                    >
                                        View
                                    </button>
                                    <button 
                                        className="dna-action-btn"
                                        onClick={() => handleEdit(event.id)}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="dna-action-btn danger"
                                        onClick={() => handleDelete(event.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EventsManagement;
