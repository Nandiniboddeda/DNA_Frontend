import React, { useEffect, useState } from 'react';
import './EventsList.css';
import { getFullDate, getTime } from '../../../helpers/dateHandling';
import { getEventStatus } from '../../../helpers/eventHelpers';
import { LoaderIcon } from '../../icons/Loader';
import { Eye, Edit, Trash2 } from 'lucide-react';
import { hasAccess } from '../../../helpers/checkAccess';

const EventsList = ({ events, onEventView, onEventEdit, onEventDelete ,isEventsLoading,isDeleteLoading,deleteEventId}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');
    const[filteredEvents,setFilteredEvents]=useState([])
    console.log({events,isEventsLoading})
    // Filter events based on search and filter
    useEffect(() => {
        setFilteredEvents(events?.filter(event => {
            const searchLower = searchTerm.toLowerCase();
            if(searchTerm.trim()===""){
                return true
            }
            if (filterField === 'all') {
                return Object.values(event).some(value =>
                    value.toString().toLowerCase().includes(searchLower)
                );
            } else {
                switch(filterField){
                    case "startDate":
                        return getFullDate(event["startDate"])?.toString().toLowerCase().includes(searchLower);
                    case "startTime":
                        return getTime(event["startDate"])?.toString().toLowerCase().includes(searchLower);
                    case "status":
                        return getEventStatus(event["startDate"])?.toString().toLowerCase().includes(searchLower);
                    default:
                        return event[filterField]?.toString().toLowerCase().includes(searchLower);

                }
            }
        })
        )
    },[searchTerm,events])

    
    console.log("filteredEvents in eventList",filteredEvents)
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
                    <option value="eventName">Title</option>
                    <option value="startDate">Date</option>
                    <option value="startTime">Time</option>
                    <option value="eventLocation">Location</option>
                    <option value="status">Status</option>
                    <option value="noOfAttendees">Attendees</option>
                </select>
                <input 
                    type="text"
                    className="dna-events-search-input"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Events Table */}
            <div className="dna-events-table-container">
                {<table className="dna-events-data-table">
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
                    {
                        !hasAccess("events:read")&&!isEventsLoading&&
                        <tr>
                                <td colSpan="8" style={{ textAlign: 'center' }}>
                                    <span>You dont have access to view this</span>
                                </td>   
                            </tr>
                    }
                    {
                        (isEventsLoading)&&
                        <tr>
                            <td colSpan="8" style={{ textAlign: 'center' }}>
                                <LoaderIcon />
                            </td>
                        </tr>
                    }
                    {hasAccess("events:read")&&!isEventsLoading&&(filteredEvents?.length===0||!filteredEvents)?
                            <tr>
                                 <td colSpan="8" style={{ textAlign: 'center' }}>
                                    <span>There are no events created</span>
                                </td> 
                                  
                            </tr>:<tbody>
                        {hasAccess("events:read")&&filteredEvents&&filteredEvents?.length>0&&filteredEvents?.map((event,index) => (
                            <tr key={event?.id}>
                                <td>{index+1}</td>
                                <td>{event?.eventName}</td>
                                <td>{getFullDate(event?.startDate)}</td>
                                <td>{getTime(event?.startDate)}</td>
                                <td>{event?.eventLocation}</td>
                                <td>
                                    <span className={`dna-events-status ${getEventStatus(event?.startDate)?.toLowerCase()}`}>
                                        {getEventStatus(event?.startDate)}
                                    </span>
                                </td>
                                <td>{event.noOfAttendees}</td>
                                <td>
                                    <div className="dna-events-action-btns">
                                        <button 
                                            className="dna-events-action-btn view"
                                            onClick={() => onEventView(event._id)}
                                            title="View"
                                        >
                                            <Eye size={16} />
                                        </button>
                                        {hasAccess("events:update")&&<button 
                                            className="dna-events-action-btn edit"
                                            onClick={() => onEventEdit(event._id)}
                                            title="Edit"
                                        >
                                            <Edit size={16} />
                                        </button>}
                                        {hasAccess("events:delete")&&<button 
                                            className="dna-events-action-btn delete"
                                            onClick={() => onEventDelete(event._id)}
                                            key={event._id}
                                            title="Delete"
                                            disabled={isDeleteLoading && deleteEventId === event._id}
                                        >
                                            {isDeleteLoading && deleteEventId === event._id ? (
                                                <LoaderIcon />
                                            ) : (
                                                <Trash2 size={16} />
                                            )}
                                        </button>}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
}                </table>}
            </div>
        </div>
    );
};

export default EventsList;
