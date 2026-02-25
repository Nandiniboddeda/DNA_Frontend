import { Users, UserPlus, MessageCircle, ArrowLeft } from "lucide-react";
import './Network.css';

const Connections = ({ getConnections, onBack, onMessage }) => {


    return (
        <div className="network-connections-container">
            {onBack && (
                <button className="network-connections-back-btn" onClick={onBack}>
                    <ArrowLeft size={20} />
                    Back
                </button>
            )}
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
                        </div>
                        <div className="network-actions">
                        <button
                            className="network-btn message"
                            onClick={onMessage}                        >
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
