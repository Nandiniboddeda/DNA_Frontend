import React from "react";
import { Users } from "lucide-react";
import './Network.css';

const ReceivedRequests = ({
  receivedRequests,
  isLoading,
  onAccept,
  onIgnore
}) => {

  if (isLoading) {
    return <div className="network-loading">Loading...</div>;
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
    <div className="network-grid">
      {receivedRequests.map((connection) => (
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
              <h3>{connection.sender?.fullName}</h3>
              <p className="network-designation">{connection.sender?.designation}</p>
            </div>
          </div>

          <div className="network-actions">
            <button
              className="network-btn connect"
              onClick={() => onAccept(connection._id)}
            >
              Accept
            </button>

            <button
              className="network-btn message"
              onClick={() => onIgnore(connection._id)}
            >
              Ignore
            </button>
          </div>

        </div>
      ))}
    </div>
  );
};

export default ReceivedRequests;
