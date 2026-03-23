import { Users, UserPlus, MessageCircle, ArrowLeft, Loader2 } from "lucide-react";
import './Network.css';
import { useState } from "react";
import { useGetViewProfile } from "../../../api/hooks";
import { LoaderIcon } from "../../icons/Loader";
import { Link } from "react-router-dom";

const Connections = ({ getConnections, searchTerm, onBack, onMessage, onProfileView, isLoading }) => {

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
            connectionStatus: 'accepted'
        });
    };
    if (isLoading) {
        return (
            <div className="network-loading">
                <LoaderIcon />
            </div>
        )
    }

    // Filter connections based on search term
    const filteredConnections = getConnections?.filter((connection) => {
        const myUserId = JSON.parse(localStorage.getItem("user"))?._id;
        const [firstId, secondId] = connection._id.split("_._");
        const isFirstUser = firstId === myUserId;

        const fullName = isFirstUser
            ? connection.receiverFullName
            : connection.senderFullName;

        return fullName?.toLowerCase().includes(searchTerm?.toLowerCase() || "");
    }) || [];

    if (!filteredConnections.length) {
        return (
            <div className="network-connections-container">
                <div className="network-empty">
                    <Users className="empty-icon" />
                    <h3>No connections found</h3>
                </div>
            </div>
        );
    }

    return (
        <div className="network-connections-container">

            <div className="network-grid">
                {filteredConnections.map((connection) => {

                    const myUserId = JSON.parse(localStorage.getItem("user"))?._id;
                    console.log("Connection in connectionsss",connection)
                    // Split the custom _id
                    const [firstId, secondId] = connection._id.split("_._");

                    const isFirstUser = firstId === myUserId;
                    const otherUserId = isFirstUser ? secondId : firstId;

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
                                    <Link to={`/profile`} state={{userId:otherUserId,fromNetwork:true,connectionStatus:connection?.status}}>
                                        <button 
                                            className="network-btn view-profile"
                                            // onClick={() => handleViewProfile(connection)}
                                        >
                                            View Profile
                                        </button>
                                    </Link>
                                </div>

                            </div>
                            <div className="network-card-actions">
                                <button
                                    className="network-btn message w-[100%]"

                                    onClick={() => onMessage && onMessage(connection)}
                                >
                                    <MessageCircle /> Message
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
