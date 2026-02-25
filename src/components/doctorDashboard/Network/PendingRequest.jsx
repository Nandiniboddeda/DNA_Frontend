import React from "react";
import { Users, ArrowLeft } from "lucide-react";

const PendingRequest = ({
    pendingRequests,
    isLoading,
    onAccept,
    onIgnore,
    onBack,
    onMessage
}) => {

    console.log("Pending Requests in Component:", pendingRequests);
    if (isLoading) {
        return <div className="network-loading">Loading...</div>;
    }

    if (!pendingRequests.length) {
        return (
            <div className="network-empty">
                <Users className="empty-icon" />
                <h3>No Pending Requests</h3>
            </div>
        );
    }

    return (
        <>
            <div className="pending-requests-container">
            {onBack && (
                <button className="pending-requests-back-btn" onClick={onBack}>
                    <ArrowLeft size={20} />
                    Back
                </button>
            )}
            <h2>Pending Requests</h2>
            <div className="network-grid">
            {pendingRequests.map((connection) => (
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
                            onClick={onMessage}                        >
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
