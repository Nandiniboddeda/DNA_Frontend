import React from "react";
import { Users, UserPlus, MessageCircle } from "lucide-react";
import { useSendRequest } from "../../../api/hooks";

const FindDoctors = ({ findDoctors, searchTerm }) => {

    const {mutate: sendRequest } = useSendRequest();

  const handleConnect = (receiverId) => {
        sendRequest({receiverId})
  }

  const filteredDoctors = findDoctors.filter((connection) =>
    (connection.fullName || connection.name || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  if (!filteredDoctors.length) {
    return (
      <div className="network-empty">
        <Users className="empty-icon" />
        <h3>No doctors found</h3>
        <p>Try searching different keywords</p>
      </div>
    );
  }

  return (
    <div className="network-grid">
      {filteredDoctors.map((connection) => (
        <div key={connection._id} className="network-card">
          <div className="network-card-header">
            <div className="network-avatar">
              {connection.profilepic ? (
                <img
                  src={connection.profilepic}
                  alt={connection.fullName || connection.name}
                />
              ) : (
                <Users className="network-avatar-icon" />
              )}
            </div>

            <div className="network-user-info">
              <h3 className="network-name">
                {connection.fullName || connection.name}
              </h3>
              <p className="network-designation">
                {connection.designation || connection.specialty}
              </p>
            </div>

            <div className="network-card-actions">
              <button className="network-btn view-profile">
                View Profile
              </button>
            </div>
          </div>

          {/* EXACT SAME EMPTY BODY LIKE YOUR CODE */}
          <div className="network-card-body">
          </div>

          <div className="network-actions">
            <button className="network-btn connect"
              onClick={() => handleConnect(connection._id)}>
              <UserPlus />
              Connect
            </button>

              <button className="network-btn message">
                <MessageCircle />
                Message
              </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FindDoctors;
