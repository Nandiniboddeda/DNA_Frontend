import React from "react";
import { Users, ArrowLeft, Loader2 } from "lucide-react";

const PendingRequest = ({
    pendingRequests,
    isLoading,
    onAccept,
    onIgnore,
    onBack,
    onMessage,
    searchTerm
}) => {

    console.log("Pending Requests in Component:", pendingRequests);
    if(isLoading){
        return(
            <div className="network-loading">
                <div className="loading-spinner">
                    <Loader2 className="animate-spin" size={40} />
                </div>
            </div>
        )
    }
    // Filter pending requests based on search term
    const filteredRequests = pendingRequests?.filter((request) => {
        const fullName = request?.receiverFullName || "";
        const designation = request?.receiverDesignation || "";
        const searchLower = (searchTerm || "").toLowerCase();
        
        return fullName.toLowerCase().includes(searchLower) || 
               designation.toLowerCase().includes(searchLower);
    }) || [];
    
    if (isLoading) {
        return <div className="network-loading">Loading...</div>;
    }

    if (!filteredRequests.length) {
        return (
            <div className="pending-requests-container">
                <div className="network-empty">
                    <Users className="empty-icon" />
                    <h3>No Pending Requests</h3>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="pending-requests-container">
            <h2>Pending Requests</h2>
            <div className="network-grid">
            {filteredRequests.map((connection) => (
                <div key={connection._id} className="network-card">

                    <div className="network-card-header">
                        <div className="network-avatar">
                            {connection?.receiverProfilePic ? (
                                <img
                                    src={connection.receiverProfilePic}
                                    alt={connection.receiverFullName}
                                />
                            ) : (
                                <Users className="network-avatar-icon" />
                            )}
                        </div>

                        <div className="network-user-info">
                            <h3 className="network-name">
                                {connection?.receiverFullName}
                            </h3>
                            <p className="network-designation">
                                {connection?.receiverDesignation}
                            </p>
                        </div>
                    </div>

                    <div className="network-actions">
                        

                        <button
                            className="network-btn message"
                            onClick={() => onMessage && onMessage(connection)}                        >
                            Message
                        </button>
                    </div>

                </div>
            ))}
            </div>
            </div>
        </>
    );
};

export default PendingRequest;
