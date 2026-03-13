import React, { useEffect, useState } from 'react';
import './EventsList.css';
import { getFullDate, getTime } from '../../../helpers/dateHandling';
import { getEventStatus } from '../../../helpers/eventHelpers';
import { LoaderIcon } from '../../icons/Loader';
import { Eye, Edit, Trash2 } from 'lucide-react';
import { hasAccess } from '../../../helpers/checkAccess';

const EventsList = ({ events, onEventView, onEventEdit, onEventDelete ,isEventsLoading,isDeleteLoading,deleteEventId, searchQuery, filterField}) => {
    const[filteredEvents,setFilteredEvents]=useState([])
    console.log({events,isEventsLoading})
    // Filter events based on search and filter
    useEffect(() => {
        setFilteredEvents(events?.filter(event => {
            const searchLower = searchQuery.toLowerCase();
            if(searchQuery.trim()===""){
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
                    case "id":
                        return event._id?.toString().toLowerCase().includes(searchLower);
                    default:
                        return event[filterField]?.toString().toLowerCase().includes(searchLower);

                }
            }
        })
        )
    },[searchQuery,events,filterField])

    
    console.log("filteredEvents in eventList",filteredEvents)
    return (
        <div className="dna-events-list-container">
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
                                    <LoaderIcon className={"w-full flex justify-center"}/>
                                </td>   
                            </tr>
                    }
                    {hasAccess("events:read")&&!isEventsLoading&&(filteredEvents?.length===0||!filteredEvents)?
                            <tr>
                                 <td colSpan="8" style={{ textAlign: 'center' ,backgroundColor:"red !important"}}>
                                    <span>There are no events created</span>
                                </td> 
                                  
                            </tr>:<tbody>
                        {hasAccess("events:read")&&filteredEvents&&filteredEvents?.length>0&&filteredEvents?.map((event,index) => (
                            <tr key={event?.id}>
                                <td data-label="ID">{index+1}</td>
                                <td data-label="Title">{event?.eventName}</td>
                                <td data-label="Date">{getFullDate(event?.startDate)}</td>
                                <td data-label="Time">{getTime(event?.startDate)}</td>
                                <td data-label="Location">{event?.eventLocation}</td>
                                <td data-label="Status">
                                    <span className={`dna-events-status ${getEventStatus(event?.startDate)?.toLowerCase()}`}>
                                        {getEventStatus(event?.startDate)}
                                    </span>
                                </td>
                                <td data-label="Attendees">{event.noOfAttendees}</td>
                                <td data-label="Actions">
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
