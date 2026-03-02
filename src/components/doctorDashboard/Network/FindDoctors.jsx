import React, { useState } from "react";
import { Users, UserPlus, MessageCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useSendRequest, useGetViewProfile } from "../../../api/hooks";
import { LoaderIcon } from "../../icons/Loader";
import { Link } from "react-router-dom";
import { ComingSoonPopUp } from "../../icons/ComingSoonPopUp";

const FindDoctors = ({ findDoctors, searchTerm, onProfileView, onBack, onMessage, isLoading }) => {

  console.log("FindDoctors component received findDoctors:", findDoctors);
  console.log("FindDoctors component received onProfileView:", onProfileView);
  console.log("FindDoctors component - onProfileView type:", typeof onProfileView);

  if (isLoading) {
    return (
      <div className="network-loading">
        <div className="loading-spinner">
          <Loader2 className="animate-spin" size={40} />
        </div>
      </div>
    );
  }

  const {mutate: sendRequest } = useSendRequest();
  const [selectedUserId, setSelectedUserId] = useState("");
  const [connectingUserId, setConnectingUserId] = useState("");
  const { data: profileData, isLoading: isProfileLoading } = useGetViewProfile(selectedUserId);

  const handleConnect = (receiverId) => {
    setConnectingUserId(receiverId);
    sendRequest({receiverId}, {
      onSuccess: () => {
        setConnectingUserId("");
      },
      onError: () => {
        setConnectingUserId("");
      }
    })
  }

  const handleViewProfile = (user) => {
    console.log("FindDoctors handleViewProfile called with user:", user);
    setSelectedUserId(user?._id);
    onProfileView({
      ...user,
      isLoading: isProfileLoading,
      profileData: profileData?.data
    });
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
        {/* <button 
          onClick={() => alert("TEST BUTTON CLICKED!")}
          style={{background: 'red', color: 'white', padding: '10px', margin: '10px'}}
        >
          TEST BUTTON
        </button> */}
      </div>
    );
  }

  return (
    <div className="find-doctors-container">
      {onBack && (
        <button className="find-doctors-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
          Back
        </button>
      )}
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
              <Link to={`/profile?userId=${connection?._id}&fromNetwork=${true}`}><button 
                className="network-btn view-profile"
                // onClick={() => handleViewProfile(connection)}
              >
                View Profile
              </button></Link>
            </div>
          </div>

            {/* EXACT SAME EMPTY BODY LIKE YOUR CODE */}
            <div className="network-card-body">
            </div>

            <div className="network-actions">
              {connection.connectionStatus === "accepted" ? (
                <button className="network-btn message" onClick={onMessage}>
                  <MessageCircle />
                  Message
                </button>
              ) : connection.connectionStatus === "pending" ? (
                <button className="network-btn connect" disabled>
                  Pending...
                </button>
              ) : (
                <>
                  <button className="network-btn connect"
                    onClick={() => handleConnect(connection._id)}
                    disabled={connectingUserId === connection._id}
                  >
                    {connectingUserId === connection._id ? (
                      <LoaderIcon />
                    ) : (
                      <>
                        <UserPlus />
                        Connect
                      </>
                    )}
                  </button>
                  <button className="network-btn message" onClick={onMessage}>
                    <MessageCircle />
                    Message
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
    
    {/* Coming Soon Popup */}
    {showComingSoon && (
        <ComingSoonPopUp />
    )}
    </>
  );
};

export default FindDoctors;
