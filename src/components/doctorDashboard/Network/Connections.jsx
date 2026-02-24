import { Users, UserPlus, MessageCircle, ArrowLeft } from "lucide-react";
import './Network.css';
import { useState } from "react";
import { useGetViewProfile } from "../../../api/hooks";

const Connections = ({ getConnections, onBack, onProfileView }) => {

    const [selectedUserId, setSelectedUserId] = useState("");
    const { data: profileData, isLoading: isProfileLoading } = useGetViewProfile(selectedUserId);
    const handleViewProfile = (connection) => {
        const myUserId = JSON.parse(localStorage.getItem("user"))?._id;
        const [firstId, secondId] = connection._id.split("_._");

        const otherUserId = firstId === myUserId ? secondId : firstId;
        const otherUserFullName = firstId === myUserId ? connection.receiverFullName : connection.senderFullName;
        const otherUserPic = firstId === myUserId ? connection.receiverProfilePic : connection.senderProfilePic;
        const otherUserDesignation = firstId === myUserId ? connection.receiverDesignation : connection.senderDesignation;

        onProfileView({
            _id: otherUserId,          
            fullName: otherUserFullName,
            profilePic: otherUserPic,
            designation: otherUserDesignation,
            connectionStatus: 'accepted' // Already connected — skip lock screen
        });
    };
    return (
        <div className="network-connections-container">
            {onBack && (
                <button className="network-connections-back-btn" onClick={onBack}>
                    <ArrowLeft size={20} />
                    Back
                </button>
            )}
            <h2>Connections</h2>
            <div className="network-grid">
                {getConnections?.map((connection) => {

                    const myUserId = JSON.parse(localStorage.getItem("user"))?._id;

                    // Split the custom _id
                    const [firstId, secondId] = connection._id.split("_._");

                    const isFirstUser = firstId === myUserId;

                    const fullName = isFirstUser
                        ? connection.receiverFullName
                        : connection.senderFullName;

                    const designation = isFirstUser
                        ? connection.receiverDesignation
                        : connection.senderDesignation;

                    const profilePic = isFirstUser
                        ? connection.receiverProfilePic
                        : connection.senderProfilePic;

                    return (
                        <div key={connection._id} className="network-card">
                            <div className="network-card-header">
                                <div className="network-avatar">
                                    {profilePic ? (
                                        <img src={profilePic} alt={fullName} />
                                    ) : (
                                        <Users />
                                    )}
                                </div>

                                <div className="network-user-info">
                                    <h3>{fullName}</h3>
                                    <p className="network-designation">
                                        {designation}
                                    </p>
                                </div>
                                <div className="network-card-actions">
                                    <button
                                        className="network-btn view-profile"
                                        onClick={() => handleViewProfile(connection)}
                                    >
                                        View Profile
                                    </button>
                                </div>
                            </div>
                            <div className="network-actions">
                                <button
                                    className="network-btn message"                        >
                                    Message
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );

}

export default Connections;
