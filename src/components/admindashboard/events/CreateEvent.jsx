import React, { useState } from 'react';
import './CreateEvent.css';

const CreateEvent = ({ onBack, onEventCreated }) => {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newEvent, setNewEvent] = useState({
        eventName: '',
        banner: '',
        trailerVideo: '',
        venue: '',
        additionalLocation: '',
        chefGuest: [],
        description: '',
        startDate: '',
        startTime: ''
    });

    const handleCreateEvent = () => {
        setShowCreateModal(true);
    };

    const handleCloseModal = () => {
        setShowCreateModal(false);
        setNewEvent({
            eventName: '',
            banner: '',
            trailerVideo: '',
            venue: '',
            additionalLocation: '',
            chefGuest: [],
            description: '',
            startDate: '',
            startTime: ''
        });
    };

    const handleSaveEvent = () => {
        // Validate required fields
        if (!newEvent.eventName || !newEvent.startDate || !newEvent.startTime) {
            alert('Please fill in all required fields (Event Name, Start Date, Start Time)');
            return;
        }

        const newEventData = {
            id: `#E${String(Date.now()).slice(-3)}`,
            title: newEvent.eventName,
            date: newEvent.startDate,
            time: newEvent.startTime,
            location: newEvent.venue,
            status: 'Upcoming',
            attendees: 0,
            ...newEvent
        };
        
        onEventCreated(newEventData);
        alert('Event created successfully!');
        handleCloseModal();
    };

    const handleChefGuestChange = (guest) => {
        if (newEvent.chefGuest.includes(guest)) {
            setNewEvent({
                ...newEvent,
                chefGuest: newEvent.chefGuest.filter(g => g !== guest)
            });
        } else {
            setNewEvent({
                ...newEvent,
                chefGuest: [...newEvent.chefGuest, guest]
            });
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
            handleChefGuestChange(e.target.value.trim());
            e.target.value = '';
        }
    };

    return (
        <div className="dna-create-event-container">
            <button className="dna-create-event-btn" onClick={handleCreateEvent}>
                + Create Event
            </button>

            {/* Create Event Modal */}
            {showCreateModal && (
                <div className="dna-create-event-modal-overlay">
                    <div className="dna-create-event-modal">
                        <div className="dna-create-event-modal-content">
                            <h3>Create New Event</h3>
                            <div className="dna-create-event-form-grid">
                                <div className="dna-create-event-form-item">
                                    <label>Event Name *</label>
                                    <input
                                        type="text"
                                        className="dna-create-event-form-input"
                                        value={newEvent.eventName}
                                        onChange={(e) => setNewEvent({...newEvent, eventName: e.target.value})}
                                        placeholder="Enter event name"
                                    />
                                </div>
                                <div className="dna-create-event-form-item">
                                    <label>Banner</label>
                                    <input
                                        type="file"
                                        className="dna-create-event-form-input"
                                        onChange={(e) => setNewEvent({...newEvent, banner: e.target.value})}
                                        placeholder="Upload banner image"
                                        accept="image/*"
                                    />
                                </div>
                                <div className="dna-create-event-form-item">
                                    <label>Event Trailer Video (optional)</label>
                                    <input
                                        type="file"
                                        className="dna-create-event-form-input"
                                        onChange={(e) => setNewEvent({...newEvent, trailerVideo: e.target.value})}
                                        placeholder="Upload trailer video"
                                        accept="video/*"
                                    />
                                </div>
                                <div className="dna-create-event-form-item">
                                    <label>Venue (address)</label>
                                    <input
                                        type="text"
                                        className="dna-create-event-form-input"
                                        value={newEvent.venue}
                                        onChange={(e) => setNewEvent({...newEvent, venue: e.target.value})}
                                        placeholder="Enter venue address"
                                    />
                                </div>
                                <div className="dna-create-event-form-item">
                                    <label>Add Location</label>
                                    <input
                                        type="text"
                                        className="dna-create-event-form-input"
                                        value={newEvent.additionalLocation}
                                        onChange={(e) => setNewEvent({...newEvent, additionalLocation: e.target.value})}
                                        placeholder="Enter additional location"
                                    />
                                </div>
                                <div className="dna-create-event-form-item">
                                    <label>Chef Guest</label>
                                    <div className="dna-create-event-chef-guest-container">
                                        <input
                                            type="text"
                                            className="dna-create-event-form-input"
                                            placeholder="Type guest name and press Enter"
                                            onKeyPress={handleKeyPress}
                                        />
                                        <div className="dna-create-event-chef-guest-list">
                                            {newEvent.chefGuest.map((guest, index) => (
                                                <div key={index} className="dna-create-event-chef-guest-tag">
                                                    {guest}
                                                    <button 
                                                        className="dna-create-event-remove-guest"
                                                        onClick={() => handleChefGuestChange(guest)}
                                                    >
                                                        ×
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="dna-create-event-form-item">
                                    <label>Description</label>
                                    <textarea
                                        className="dna-create-event-form-textarea"
                                        value={newEvent.description}
                                        onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                                        placeholder="Enter event description"
                                        rows="4"
                                    />
                                </div>
                                <div className="dna-create-event-form-item">
                                    <label>Event Start Date *</label>
                                    <input
                                        type="date"
                                        className="dna-create-event-form-input"
                                        value={newEvent.startDate}
                                        onChange={(e) => setNewEvent({...newEvent, startDate: e.target.value})}
                                    />
                                </div>
                                <div className="dna-create-event-form-item">
                                    <label>Event Start Time *</label>
                                    <input
                                        type="time"
                                        className="dna-create-event-form-input"
                                        value={newEvent.startTime}
                                        onChange={(e) => setNewEvent({...newEvent, startTime: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="dna-create-event-modal-actions">
                                <button className="dna-create-event-cancel-btn" onClick={handleCloseModal}>
                                    Cancel
                                </button>
                                <button className="dna-create-event-save-btn" onClick={handleSaveEvent}>
                                    Create Event
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CreateEvent;
