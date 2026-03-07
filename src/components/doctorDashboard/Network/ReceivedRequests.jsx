import React, { useState } from "react";
import { Users, ArrowLeft, Loader2 } from "lucide-react";
import { LoaderIcon } from "../../icons/Loader";
import './Network.css';

const ReceivedRequests = ({
  receivedRequests,
  isLoading,
  onAccept,
  onIgnore,
  onBack,
  searchTerm
}) => {
  const [processingAction, setProcessingAction] = useState({ requestId: "", action: "" });

  const filterRequests = receivedRequests.filter(request =>{
    const fullName =request?.senderFullName || "";
    const designation = request?.senderDesignation || "";
    const searchLower = (searchTerm || "").toLowerCase();

    return fullName.toLowerCase().includes(searchTerm) || 
           designation.toLowerCase().includes(searchTerm);
    }) || [];

  const handleAccept = (requestId) => {
    setProcessingAction({ requestId, action: "accept" });
    onAccept(requestId);
  };

  const handleIgnore = (requestId) => {
    setProcessingAction({ requestId, action: "ignore" });
    onIgnore(requestId);
  };

  if (isLoading) {
    return (
      <div className="network-loading">
        <LoaderIcon />
      </div>
    )
  }

  if (!receivedRequests.length) {
    return (
      <div className="network-empty">
        <Users className="empty-icon" />
        <h3>No Received Requests</h3>
      </div>
    );
  }

  return (
    <>
      <div className="received-requests-container">
        {onBack && (
          <button className="received-requests-back-btn" onClick={onBack}>
            <ArrowLeft size={20} />
            Back
          </button>
        )}
        <div className="network-grid">
          {filterRequests.map((connection) => (
            <div key={connection._id} className="network-card">

              <div className="network-card-header">
                <div className="network-avatar">
                  {connection?.senderProfilePic ? (
                    <img
                      src={connection?.senderProfilePic}
                      alt={connection?.senderFullName}
                    />
                  ) : (
                    <Users className="network-avatar-icon" />
                  )}
                </div>

                <div className="network-user-info">
                  <h3>{connection?.senderFullName}</h3>
                  <p className="network-designation">{connection.senderDesignation}</p>
                </div>
              </div>

              <div className="network-actions">
                <button
                  className="network-btn connect"
                  onClick={() => handleAccept(connection._id)}
                  disabled={processingAction.requestId === connection._id}
                >
                  {processingAction.requestId === connection._id && processingAction.action === "accept" ? (
                    <LoaderIcon />
                  ) : (
                    "Accept"
                  )}
                </button>

                <button
                  className="network-btn pending"
                  onClick={() => handleIgnore(connection._id)}
                  disabled={processingAction.requestId === connection._id}
                >
                  {processingAction.requestId === connection._id && processingAction.action === "ignore" ? (
                    <LoaderIcon />
                  ) : (
                    "Ignore"
                  )}
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ReceivedRequests;
