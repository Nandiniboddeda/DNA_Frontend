import React, { useEffect, useState } from 'react';
import './CreateEvent.css';
import { toInputDate, toInputTime } from '../../../helpers/dateHandling';
import { LoaderIcon } from '../../icons/Loader';
import { hasAccess } from '../../../helpers/checkAccess';

const CreateEvent = ({ onBack, onEventCreated ,
    isCreationLoading,isUpdateLoading,showCreateModal, setShowCreateModal,
    eventData,setEventData,isUpdateEvent,handleUpdateEvent,isCreateSuccess,isUpdateSuccess
    }) => {
        
        console.log("eventData in createEvent",eventData?.eventMedia?.banner)

    const [newEvent, setNewEvent] = useState({
         eventName: eventData?.eventName??'',
        banner: eventData?.eventMedia?.banner??'',
        trailer:eventData?.eventMedia?.trailer?? '',
        eventLocation:eventData?.eventLocation?? '',
        additionalLocation: eventData?.additionalLocation??'',
        guests:eventData?.guests??[],
        description: eventData?.description??'',
        startDate: toInputDate(eventData?.startDate)??'',
        startTime: toInputTime(eventData?.startDate)??'',
        registrationFee:eventData?.registrationFee??0
    });
            console.log("newEvent eventData in createEvent",newEvent)


    const handleCreateEvent = () => {
        setShowCreateModal(true);
    };

    const handleCloseModal = () => {
        setShowCreateModal(false);
        setNewEvent({
            eventName: '',
            banner: '',
            trailer: '',
            eventLocation: '',   
            additionalLocation: '',
            guests: [],
            description: '',
            startDate: '',
            startTime: '',
            registrationFee:0
        });
        setEventData(null)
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
            location: newEvent.eventLocation,
            status: 'Upcoming',
            attendees: 0,
            ...newEvent
        };
        if(isUpdateEvent) handleUpdateEvent(newEventData)
        else onEventCreated(newEventData);        
        // alert('Event created successfully!');
        
    };

    const handleChiefGuestChange = (guest) => {
        
        if (newEvent.guests.includes(guest)) {
            setNewEvent({
                ...newEvent,
                guests: newEvent.guests.filter(g => g !== guest)
            });
        } else {
            setNewEvent({
                ...newEvent,
                guests: [...newEvent.guests, guest]
            });
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
            handleChiefGuestChange(e.target.value.trim());
            e.target.value = '';
        }
    };

    const handleProfileImageUpload = (e) => {

    const file = e.target.files[0];

    if (file) {

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onloadend = () => {

        setNewEvent({...newEvent, banner: reader.result})

      };


    }

  };

  useEffect(()=>{
        setNewEvent({
        eventName: eventData?.eventName??'',
        banner: eventData?.eventMedia?.banner??'',
        trailer:eventData?.eventMedia?.trailer?? '',
        eventLocation:eventData?.eventLocation?? '',
        additionalLocation: eventData?.additionalLocation??'',
        guests:eventData?.guests??[],
        description: eventData?.description??'',
        startDate: toInputDate(eventData?.startDate)??'',
        startTime: toInputTime(eventData?.startDate)??'',
        registrationFee:eventData?.registrationFee??0
        })
    },[eventData])



    useEffect(()=>{
        if(isCreateSuccess||isUpdateSuccess){
            handleCloseModal();
        }
    },[isCreateSuccess,isUpdateSuccess])

    console.log("EventData in create Event",eventData)
    console.log("newEvent",newEvent,{isCreationLoading});
    return (
        <div className="dna-create-event-container">
            {hasAccess("events:write")&&
            <button className="dna-create-event-btn" onClick={handleCreateEvent}>
                + Create Event
            </button>}

            {/* Create Event Modal */}  
            {showCreateModal && (
                <div className="dna-create-event-modal-overlay">
                    <div className="dna-create-event-modal">
                        <div className="dna-create-event-modal-content">
                            <div className="dna-create-event-modal-header">
                                <button 
                                        className="dna-create-event-back-btn"
                                        onClick={handleCloseModal}
                                        title="Back to Events"
                                    >
                                        &times;
                                    </button>
                                    <h3>{isUpdateEvent ? 'Update Event' : 'Create New Event'}</h3>
                                </div>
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
                                            onChange={(e) => handleProfileImageUpload(e)}
                                            placeholder="Upload banner image"
                                            accept="image/*"
                                        />
                                    </div>
                                    <div className="dna-create-event-form-item">
                                        <label>Event Trailer Video (optional)</label>
                                        <input
                                            type="url"
                                            className="dna-create-event-form-input"
                                            onChange={(e) => setNewEvent({...newEvent, trailer: e.target.value})}
                                            placeholder="Enter trailer video URL"
                                        />
                                    </div>
                                    <div className="dna-create-event-form-item">
                                        <label>Venue (address)</label>
                                        <input
                                            type="text"
                                            className="dna-create-event-form-input"
                                            value={newEvent.eventLocation}
                                            onChange={(e) => setNewEvent({...newEvent, eventLocation: e.target.value})}
                                            placeholder="Enter Venue address"
                                        />
                                    </div>
                                    <div className="dna-create-event-form-item">
                                        <label>Chief Guest</label>
                                        <div className="dna-create-event-chef-guest-container">
                                            <input
                                                type="text"
                                                className="dna-create-event-form-input"
                                                placeholder="Type guest name and press Enter"
                                                onKeyPress={handleKeyPress}
                                            />
                                            <div className="dna-create-event-chef-guest-list">
                                                {newEvent?.guests.map((guest, index) => (
                                                    <div key={index} className="dna-create-event-chef-guest-tag">
                                                        {guest}
                                                        <button 
                                                            className="dna-create-event-remove-guest"
                                                            onClick={() => handleChiefGuestChange(guest)}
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
                                        <label>Registration Fee *</label>
                                        <input
                                            type="number"
                                            className="dna-create-event-form-input"
                                            value={Number(newEvent.registrationFee).toString()}
                                            onChange={(e) => setNewEvent({...newEvent, registrationFee: e.target.value})}
                                            min="0"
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
                                    {isUpdateEvent?<button className="dna-create-event-save-btn" onClick={handleSaveEvent}>
                                        {isUpdateLoading?<LoaderIcon />:"Update Event"}
                                    </button>:
                                    <button className="dna-create-event-save-btn" onClick={handleSaveEvent}>
                                        {isCreationLoading?<LoaderIcon />:"Create Event"}
                                    </button>}
                                </div>
                            </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CreateEvent;
