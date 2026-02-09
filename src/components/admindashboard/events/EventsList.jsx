import React, { useState } from 'react';
import './EventsList.css';

const EventsList = ({ events, onEventView, onEventEdit, onEventDelete }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');

    // Filter events based on search and filter
    const filteredEvents = events.filter(event => {
        const searchLower = searchTerm.toLowerCase();
        
        if (filterField === 'all') {
            return Object.values(event).some(value => 
                value.toString().toLowerCase().includes(searchLower)
            );
        } else {
            return event[filterField]?.toString().toLowerCase().includes(searchLower);
        }
    });

    return (
        <div className="dna-events-list-container">
            {/* Search and Filter */}
            <div className="dna-events-search-container">
                <select 
                    className="dna-events-filter-select"
                    value={filterField}
                    onChange={(e) => setFilterField(e.target.value)}
                >
                    <option value="all">All Fields</option>
                    <option value="id">ID</option>
                    <option value="title">Title</option>
                    <option value="date">Date</option>
                    <option value="time">Time</option>
                    <option value="location">Location</option>
                    <option value="status">Status</option>
                    <option value="attendees">Attendees</option>
                </select>
                <input 
                    type="text"
                    className="dna-events-search-input"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="dna-events-search-btn">
                    🔍
                </button>
            </div>

            {/* Events Table */}
            <div className="dna-events-table-container">
                <table className="dna-events-data-table">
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
                        {filteredEvents.map(event => (
                            <tr key={event.id}>
                                <td>{event.id}</td>
                                <td>{event.title}</td>
                                <td>{event.date}</td>
                                <td>{event.time}</td>
                                <td>{event.location}</td>
                                <td>
                                    <span className={`dna-events-status ${event.status.toLowerCase()}`}>
                                        {event.status}
                                    </span>
                                </td>
                                <td>{event.attendees}</td>
                                <td>
                                    <button 
                                        className="dna-events-action-btn"
                                        onClick={() => onEventView(event.id)}
                                    >
                                        View
                                    </button>
                                    <button 
                                        className="dna-events-action-btn"
                                        onClick={() => onEventEdit(event.id)}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="dna-events-action-btn danger"
                                        onClick={() => onEventDelete(event.id)}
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

export default EventsList;
