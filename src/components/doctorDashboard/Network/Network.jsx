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
import useWindowSize from '../../../helpers/windowSize';
import ComingPopUp from '../../../reusableComponents/ComingPopUp';



const Network = ({ onBack, initialTab = 'connections' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [localPending, setLocalPending] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const[searchParams,setSearchParams]=useSearchParams();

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
    ? users?.usersList?.filter(user =>
       user.fullName && user.fullName !== authUser?.fullName
    )
    : [];

   const handleCardClick = () => {
      setShowPopup(true);
    };
  
    const handleProfileCardClick = () => {
      if (onMenuClick) {
        onMenuClick('Settings > Profile');
      } 
    };
    const handleClosePopup = (e) => {
      if (e) e.stopPropagation();
      setShowPopup(false);
    };

  const messages = [];

  const { data: pendingData, isLoading: isPendingLoading } = useGetAllPendingRequests();
  const { mutate: acceptRequest } = useAcceptRequest();

  const windowSize=useWindowSize()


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
    setShowPopup(true);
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
  
  useEffect(()=>{
    setActiveTab(searchParams.get("initialValue")||initialTab);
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
            searchTerm={searchTerm}
            onProfileView={handleProfileView}
            onBack={() => setActiveTab('connections')}
            onMessage={handleMessage}
            isLoading={isFetchLoading}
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
            onBack={() => setActiveTab('connections')}
            searchTerm={searchTerm}
          />
        )
      case 'requestReceived':
        return (
          <ReceivedRequests
            receivedRequests={receivedRequests}
            isLoading={isPendingLoading}
            onAccept={handleAccept}
            onIgnore={handleIgnore}
            searchTerm={searchTerm}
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
          <div className="network-header-row">
            <div className="network-header">
              <h1 className="network-title">Network</h1>
              <p className="network-subtitle">Connect with healthcare professionals</p>
            </div>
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
              className={`network-tab flex flex-col md:flex-row ${activeTab === 'connections' ? 'active' : ''}`}
              onClick={() => setSearchParams({initialValue:'connections'})}
            >
              <Users size={18} />
              {<span className='w-[100%] overflow-hidden text-ellipsis'>Connections</span>}
            </button>
            <button
              className={`network-tab flex flex-col md:flex-row ${activeTab === 'find-doctors' ? 'active' : ''}`}
              onClick={() => setSearchParams({initialValue:'find-doctors'})}
            >
              <Search size={18} />
              {<span className='w-[100%] overflow-hidden text-ellipsis'>Find Doctors</span>}
            </button>
            <button
              className={`network-tab flex flex-col md:flex-row ${activeTab === 'pendingRequests' ? 'active' : ''}`}
              onClick={() => setSearchParams({initialValue:'pendingRequests'})}
            >
              <Send size={18} />
              {<span className='w-[100%] overflow-hidden text-ellipsis'>Pending Requests</span>}
            </button>
            <button
              className={`network-tab flex flex-col md:flex-row ${activeTab === 'requestReceived' ? 'active' : ''}`}
              onClick={() => setSearchParams({initialValue:'requestReceived'})}
            >
              <Clock size={18} />
              {<span className='w-[100%] overflow-hidden text-ellipsis'>Request Received</span>}
            </button>
          </div>

          <div className="network-content">
            {renderContent()}
          </div>
        </div>
      )}
      {showPopup && (
        <ComingPopUp handleClosePopup={handleClosePopup}/>
      )}
    </div>
  );
};
export default Network;
