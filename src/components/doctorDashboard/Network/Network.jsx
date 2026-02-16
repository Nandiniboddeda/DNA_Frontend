import React, { useState } from 'react';
import { Users, UserPlus, MessageCircle, Search, Filter, Star, MapPin, Briefcase } from 'lucide-react';
import './Network.css';
import { useAuth } from '../../../context/AuthContext';
import { useGetAllUsersInUserDashboard } from '../../../api/hooks';
import NetworkProfileView from './NetworkProfileView';

const Network = () => {
  const [activeTab, setActiveTab] = useState('connections');
  const [searchTerm, setSearchTerm] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const { data: users, isLoading: isFetchLoading } = useGetAllUsersInUserDashboard();
  const { authUser } = useAuth();

  // Filter out the logged-in user from connections
  const connections = [];

  const findDoctors = users ? users?.usersList.filter(user => user._id !== authUser?._id) : [];;

  const messages = [];

  const renderConnections = () => {
    if (isFetchLoading) {
      return (
        <div className="network-loading">
          <div className="loading-spinner">Loading connections...</div>
        </div>
      );
    }

    if (!connections || connections.length === 0) {
      return (
        <div className="network-empty">
          <Users className="empty-icon" />
          <h3>No connections found</h3>
          <p>Start connecting with healthcare professionals</p>
        </div>
      );
    }

    return (
      <div className="network-grid">
        {connections.map((connection) => (
          <div key={connection.id} className="network-card">
            <div className="network-card-header">
              <div className="network-avatar">
                {connection.profilepic ? (
                  <img src={connection.profilepic} alt={connection.fullName || connection.name} />
                ) : (
                  <Users className="network-avatar-icon" />
                )}
              </div>
              <div className="network-user-info">
                <h3 className="network-name">{connection.fullName || connection.name}</h3>
                <p className="network-designation">{connection.designation || connection.specialty}</p>
              </div>
              <div className="network-card-actions">
                <button className="network-btn view-profile" onClick={() => handleViewProfile(connection)}>
                  View Profile
                </button>
              </div>
            </div>
            <div className="network-card-body">


            </div>
            <div className="network-actions">
              <button className="network-btn connect">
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

  const renderFindDoctors = () => (
    <div className="network-grid">
      {findDoctors.map((connection) => (
        <div key={connection.id} className="network-card">
          <div className="network-card-header">
            <div className="network-avatar">
              {connection.profilepic ? (
                <img src={connection.profilepic} alt={connection.fullName || connection.name} />
              ) : (
                <Users className="network-avatar-icon" />
              )}
            </div>
            <div className="network-user-info">
              <h3 className="network-name">{connection.fullName || connection.name}</h3>
              <p className="network-designation">{connection.designation || connection.specialty}</p>
            </div>
            <div className="network-card-actions">
              <button className="network-btn view-profile" onClick={() => handleViewProfile(connection)}>
                View Profile
              </button>
            </div>
          </div>
          <div className="network-card-body">


          </div>
          <div className="network-actions">
            <button className="network-btn connect">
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

  const renderGroups = () => (
    <div className="groups-list">
      {groups.map((group) => (
        <div key={group.id} className="group-card">
          <div className="group-header">
            <div className="group-info">
              <h3 className="group-name">{group.name}</h3>
              <p className="group-description">{group.description}</p>
            </div>
            <div className="group-stats">
              <span className="group-members">{group.members.toLocaleString()} members</span>
              <span className={`group-category ${group.category.toLowerCase()}`}>
                {group.category}
              </span>
            </div>
          </div>
          <div className="group-actions">
            {group.joined ? (
              <button className="group-btn joined">
                Joined
              </button>
            ) : (
              <button className="group-btn join">
                Join Group
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const handleViewProfile = (user) => {
    setSelectedUser(user);
    setShowProfile(true);
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
    setSelectedUser(null);
  };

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
        return renderConnections();
      case 'find-doctors':
        return renderFindDoctors();
      case 'groups':
        return renderGroups();
      default:
        return renderConnections();
    }
  };

  return (
    <div className="network-container">
      {!showProfile && (
        <>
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

            <div className="network-filters">
              <button className="network-filter-btn">
                <Filter className="network-filter-icon" />
                Filter
              </button>
            </div>
          </div>

          <div className="network-tabs">
            <button
              className={`network-tab ${activeTab === 'connections' ? 'active' : ''}`}
              onClick={() => setActiveTab('connections')}
            >
              Connections
            </button>
            <button
              className={`network-tab ${activeTab === 'find-doctors' ? 'active' : ''}`}
              onClick={() => setActiveTab('find-doctors')}
            >
              Find Doctors
            </button>
          </div>
        </>
      )}

      <div className="network-content">
        {showProfile ? (
          <NetworkProfileView 
            user={selectedUser} 
            onClose={handleCloseProfile} 
          />
        ) : (
          renderContent()
        )}
      </div>
    </div>
  );
};

export default Network;
