import React, { useState, useEffect } from 'react';
import { Users, UserPlus, MessageCircle, Search, Filter, Star, MapPin, Briefcase, ArrowLeft, Send, Clock, UserCheck } from 'lucide-react';
import './Network.css';
import { useAuth } from '../../../context/AuthContext';
import { useAcceptRequest, useGetAllConnections, useGetAllPendingRequests, useGetAllUsersInUserDashboard, useGetFindDoctor } from '../../../api/hooks';
import FindDoctors from './FindDoctors';
import Connections from './Connections';
import PendingRequest from './PendingRequest';
import ReceivedRequests from './ReceivedRequests';
import NetworkProfileView from './NetworkProfileView';
import { useSearchParams } from 'react-router-dom';
import ComingSoonPopup from './ComingSoonPopup';

const Network = ({ onBack, initialTab = 'connections' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [localPending, setLocalPending] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showComingSoon, setShowComingSoon] = useState(false);



  const[searchParams,setSearchParams]=useSearchParams();


 const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });



  
 const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });



  
  const { data: users, isLoading: isFetchLoading } = useGetFindDoctor();
  const { authUser, _id } = useAuth();
  const { data: getConnections } = useGetAllConnections();

  // Filter out the logged-in user from connections
  const connections = [];

  const myUserId = authUser?._id;

  // Get all connected user IDs
  const connectedUserIds = getConnections?.getConnections?.map(conn => {
    const [firstId, secondId] = conn._id.split("_._");
    return firstId === myUserId ? secondId : firstId;
  }) || [];

  // Filter users - note: findDoctors API doesn't return _id fields, so we can't filter by connectedUserIds
  const findDoctors = users
    ? users.usersList.filter(user =>
       user.fullName && user.fullName !== authUser?.fullName
    )
    : [];


  const messages = [];

  const { data: pendingData, isLoading: isPendingLoading } = useGetAllPendingRequests();
  const { mutate: acceptRequest } = useAcceptRequest();


  console.log("Pending Requests:", pendingData);
  // Sent Requests (I sent to others)
  const userId = authUser?._id;


  const handleAccept = (requestId) => {
    acceptRequest(
      { requestId, status: "accepted" },
      {
        onSuccess: () => {
          setLocalPending(prev =>
            prev.filter(req => req._id !== requestId)
          );
        }
      }
    );
  };

  const handleIgnore = (requestId) => {
    acceptRequest(
      { requestId, status: "rejected" },
      {
        onSuccess: () => {
          setLocalPending(prev =>
            prev.filter(req => req._id !== requestId)
          );
        }
      }
    );
  };

  const handleProfileView = (user) => {
    console.log("handleProfileView called with user:", user);
    setSelectedUser(user);
    setShowProfile(true);
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
    setSelectedUser(null);
  };

  const handleMessage = () => {
    setShowComingSoon(true);
  };

  useEffect(() => {
    console.log("Pending Requests1:", pendingData);
    const userId = JSON.parse(localStorage.getItem("user"))?._id;
    const sent = [];
    const received = [];
    pendingData?.data.forEach(data => {
      const idsArr = data._id.split("_._")
      if (String(idsArr[0]) === String(userId)) {
        sent.push(data);
      }
      else if (String(idsArr[1]) === String(userId)) {
        received.push(data);
      }
    })

    setPendingRequests(sent);
    setReceivedRequests(received)
    console.log("User ID from localStorage:", userId);
  }, [pendingData])


  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial call
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial call
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  
  useEffect(()=>{
    setActiveTab(searchParams.get("initialValue"));
  },[searchParams])

  console.log("activeeeTabsss",activeTab)

  const renderMessages = () => (
    <div className="messages-list">
      {messages.map((message) => (
        <div key={message.id} className={`message-card ${message.unread ? 'unread' : ''}`}>
          <div className="message-avatar">
            <Users className="message-avatar-icon" />
          </div>
          <div className="message-content">
            <div className="message-header">
              <h4 className="message-sender">{message.sender}</h4>
              <span className="message-time">{message.time}</span>
            </div>
            <h5 className="message-subject">{message.subject}</h5>
            <p className="message-preview">{message.preview}</p>
          </div>
          <div className="message-actions">
            <button className="message-btn">
              View
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'connections':
        return (
          <Connections
            getConnections={getConnections?.getConnections}
            onProfileView={handleProfileView}
          />
        )
      case 'find-doctors':
        return (
          <FindDoctors
            findDoctors={findDoctors}
            searchTerm={searchTerm}
            authUser={authUser}
            isLoading={isFetchLoading}
            onProfileView={handleProfileView}
            onMessage={handleMessage}
          />
        )
      case 'pendingRequests':
        return (
          <PendingRequest
            pendingRequests={pendingRequests}
            isLoading={isPendingLoading}
            onAccept={handleAccept}
            onIgnore={handleIgnore}
            onMessage={handleMessage}
          />
        )
      case 'requestReceived':
        return (
          <ReceivedRequests
            receivedRequests={receivedRequests}
            isLoading={isPendingLoading}
            onAccept={handleAccept}
            onIgnore={handleIgnore}
          />
        );

      // default:
      //   return renderConnections();
    }
  };

  return (
    <div className="network-container">
      {onBack && (
        <button className="network-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
          Back
        </button>
      )}
      {showProfile ? (
        <NetworkProfileView
          user1={selectedUser}
          onClose={handleCloseProfile}
        />
      ) : (
        <div>
          <div className="network-header">
            <h1 className="network-title">Network</h1>
            <p className="network-subtitle">Connect with healthcare professionals</p>
          </div>

          <div className="network-controls">
            <div className="network-search">
              <Search className="network-search-icon" />
              <input
                type="text"
                placeholder="Search network..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="network-search-input"
              />
            </div>
          </div>

          <div className="network-tabs">
            <button
              className={`network-tab ${activeTab === 'connections' ? 'active' : ''}`}
              onClick={() => setSearchParams({initialValue:'connections'})}
            >
              <Users size={18} />
              {windowSize?.width>=500&&<span>Connections</span>}
            </button>
            <button
              className={`network-tab ${activeTab === 'find-doctors' ? 'active' : ''}`}
              onClick={() => setSearchParams({initialValue:'find-doctors'})}
            >
              <Search size={18} />
              {windowSize?.width>=500&&<span>Find Doctors</span>}
            </button>
            <button
              className={`network-tab ${activeTab === 'pendingRequests' ? 'active' : ''}`}
              onClick={() => setSearchParams({initialValue:'pendingRequests'})}
            >
              <Send size={18} />
              {windowSize?.width>=500&&<span>Pending Requests</span>}
            </button>
            <button
              className={`network-tab ${activeTab === 'requestReceived' ? 'active' : ''}`}
              onClick={() => setSearchParams({initialValue:'requestReceived'})}
            >
              <Clock size={18} />
              {windowSize?.width>=500&&<span>Request Received</span>}
            </button>
          </div>

          <div className="network-content">
            {renderContent()}
          </div>
        </div>
      )}
      <ComingSoonPopup isOpen={showComingSoon} onClose={() => setShowComingSoon(false)} />
    </div>
  );
};

export default Network;
