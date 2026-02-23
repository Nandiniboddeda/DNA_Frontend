import React, { useState, useEffect } from 'react';
import { User, Briefcase, GraduationCap, Award, Video, Image, MapPin, Mail, Phone, Calendar, ArrowLeft, ThumbsUp, Share2, Linkedin, Twitter, Globe, CheckCircle, Edit, Lock } from 'lucide-react';
import './NetworkProfileView.css';
import { AuthContext } from '../../../context/AuthContext';
import doctorDoodle from '../../../assets/doctor-doodle.svg';
import { useGetViewProfile, useSendRequest } from '../../../api/hooks';
import { LuLoaderCircle } from "react-icons/lu";

const NetworkProfileView = ({ user1, onClose }) => {

  const [selectedUserId, setSelectedUserId] = useState("");
  const [profileData, setProfileData] = useState(null);
  console.log("FindDoctors handleViewProfile called with user:------>", user1);
  const { data: user, isLoading: isProfileLoading } = useGetViewProfile(user1?._id);

  const [selectedImage, setSelectedImage] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(234);
  const [shareCount, setShareCount] = useState(89);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [expandedBio, setExpandedBio] = useState(false);
  const [requestStatus, setRequestStatus] = useState('none');

  // Connection status from API response
  const connectionStatus = user?.connectionStatus || null; // "accepted", "pending", or null
  const isConnected = connectionStatus === 'accepted';

  // Use the shared sendRequest hook from FindDoctors component
  const { sendRequest } = useSendRequest();

  useEffect(() => {
    console.log("User data from API:", user);
    if (user?.data) {
      setProfileData({
        profileImage: user.data.profilepic || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
        fullName: user.data.fullName || user.data.name || 'Dr. Name',
        designation: user.data.designation || user.data.specialty || 'Doctor',
        email: user.data.email || 'email@example.com',
        phone: user.data.phoneNo || '+1 (555) 123-4567',
        bio: user.data.bio || 'Doctor biography will be displayed here.',
        hospitalName: user.data.hospitalName || '',
        introVideo: user.data.profile?.introVideo || '',
        totalExperience: user.data.profile?.yearsOfExperience || 0,
        workExperience: user.data.profile?.experience ? user.data.profile.experience.map(exp => ({
          id: exp._id || Date.now(),
          role: exp.jobTitle || user.data.designation || 'Doctor',
          hospital: exp.hospital || '',
          duration: {
            from: exp.from || '',
            to: exp.to || ''
          }
        })) : [],
        education: user.data.profile?.education?.length
          ? user.data.profile.education.map((edu, index) => ({
            id: edu._id || index,
            degree: edu.degree || '',
            university: edu.university || '',
            year: edu.year || ''
          }))
          : [],
        achievements: user.data.profile?.achievements?.length
          ? user.data.profile.achievements.map((ach, index) => ({
            id: ach._id || index,
            name: ach.achievementsName || '',
            organization: ach.issuingOrganization || '',
            image: ach.achievementsImages || ''
          }))
          : [],
        videos: user.data.profile?.mediaUpload
          ? user.data.profile.mediaUpload
            .filter(item => item.type === "video")
            .map(video => ({
              id: video._id,
              title: "Video Content",
              url: video.url
            }))
          : [],
        gallery: user.data.profile?.mediaUpload
          ? user.data.profile.mediaUpload
            .filter(item => item.type === "image")
            .map(img => ({
              id: img._id,
              url: img.url,
              caption: "Gallery Image"
            }))
          : [],
      });
    }
  }, [user]);

  const truncateText = (text, maxLength = 200) => {
    if (text?.length <= maxLength) return text;
    return text?.slice(0, maxLength) + '...';
  };

  const truncateTextShort = (text, maxLength = 100) => {
    if (text?.length <= maxLength) return text;
    return text?.slice(0, maxLength) + '...';
  };

  const toggleBioExpansion = () => setExpandedBio(!expandedBio);
  const openLightbox = (image) => setSelectedImage(image);
  const closeLightbox = () => setSelectedImage(null);

  const showCenteredAlert = (message) => {
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);
  };

  const handleLike = () => {
    showCenteredAlert('Coming Soon!');
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleShare = (platform) => {
    showCenteredAlert('Coming Soon!');
    setShareCount(prev => prev + 1);
    setShowShareMenu(false);
  };

  const handleSendRequest = async () => {
    if (connectionStatus === 'pending' || connectionStatus === 'accepted') {
      return; // Don't send if already pending or accepted
    }

    try {
      // Use the shared sendRequest hook from FindDoctors component
      await sendRequest(user1?._id);
      setRequestStatus('pending');
      showCenteredAlert('Request sent successfully!');

      // Pass the updated status back to parent component after successful request
      if (typeof onClose === 'function') {
        setTimeout(() => {
          onClose({
            userId: user1?._id,
            status: 'pending',
            action: 'requestSent'
          });
        }, 1500); // Delay to allow user to see the success message
      }
    } catch (error) {
      console.error('Failed to send connection request:', error);
      showCenteredAlert('Failed to send request. Please try again.');
      // Don't reset status on error - let user try again
    }
  };

  const copyProfileLink = () => {
    showCenteredAlert('Coming Soon!');
    navigator.clipboard.writeText(window.location.href);
    setShowShareMenu(false);
  };

  const getYouTubeVideoId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  if (isProfileLoading) {
    return (
      <div className="network-loader-wrapper">
        <LuLoaderCircle className="network-loader-icon" />
      </div>
    )
  }

  return (
    <div className="network-view-profile-container">
      {/* Back Button */}
      <button className="network-profile-back-btn" onClick={() => {
        if (requestStatus === 'pending') {
          // If request was sent, pass the updated status back to parent
          onClose({
            userId: user1?._id,
            status: 'pending',
            action: 'requestSent'
          });
        } else {
          // Normal close
          onClose();
        }
      }}>
        <ArrowLeft size={24} />
      </button>

      {/* ===== LOCK SCREEN OVERLAY for non-connected users ===== */}
      {!isConnected && (
        <div className="network-lock-overlay">
          {/* Animated floating particles */}
          <div className="network-lock-particles">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`network-lock-particle network-lock-particle--${i + 1}`} />
            ))}
          </div>

          <div className="network-lock-modal">
            {/* Animated lock icon */}
            <div className="network-lock-icon-wrapper">
              <div className="network-lock-icon-ring network-lock-icon-ring--outer" />
              <div className="network-lock-icon-ring network-lock-icon-ring--inner" />
              <div className="network-lock-icon-center">
                <Lock size={36} strokeWidth={2} />
              </div>
            </div>

            <h2 className="network-lock-heading">Profile Locked</h2>

            <p className="network-lock-subtext">
              {connectionStatus === 'pending'
                ? 'Your connection request is pending approval. Once accepted, you\'ll have full access to this profile.'
                : 'You are not connected with this doctor yet. Send a connection request to view their full profile.'}
            </p>

            {/* Status badge */}
            <div className={`w ${connectionStatus === 'pending' ? 'pending' : 'not-connected'}`}>
              <span className="network-lock-status-dot" />
              {connectionStatus === 'pending' ? 'Request Pending' : 'Not Connected'}
            </div>

            {/* Back to Doctors Button */}
            <button className="network-lock-back-btn" onClick={onClose}>
              <span className="network-lock-back-btn-icon">←</span>
              <span className="network-lock-back-btn-text">Back to Doctors</span>
            </button>

            {/* Decorative card strips below */}
            <div className="network-lock-preview-strips">
              <div className="network-lock-strip" />
              <div className="network-lock-strip network-lock-strip--short" />
              <div className="network-lock-strip network-lock-strip--medium" />
            </div>
          </div>
        </div>
      )}

      {/* ===== MAIN PROFILE CONTENT (blurred when not connected) ===== */}
      <main className={`network-main-content-only ${!isConnected ? 'network-content-blurred' : ''}`}>
        {/* Overview Section */}
        <section id="overview" className="network-content-section">
          <div className="network-section-header">
            <div className="network-profile-header-row">
              <div className="network-sidebar-header">
                <div className="network-profile-image-container">
                  {profileData?.profileImage ? (
                    <img src={profileData?.profileImage} alt="Profile" className="network-profile-image" />
                  ) : (
                    <div className="network-profile-image-placeholder">
                      <User size={64} />
                    </div>
                  )}
                </div>
                <div className="network-profile-text-info">
                  <h2 className="network-doctor-view-name">{profileData?.fullName}</h2>
                  <p className="network-doctor-view-designation">{profileData?.designation}</p>
                </div>
              </div>

              {/* Intro Video */}
              {profileData?.introVideo && (
                <div className="network-intro-video-container">
                  <div className="network-video-player">
                    {profileData?.introVideo?.includes('youtube.com') || profileData?.introVideo?.includes('youtu.be') ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${getYouTubeVideoId(profileData?.introVideo)}`}
                        title="Intro Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="network-video-iframe"
                      />
                    ) : (
                      <video controls className="network-video-element">
                        <source src={profileData?.introVideo} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                </div>
              )}

              {/* Request Button */}
              <div className="network-request-button-container">
                <button
                  className={`network-profile-request-btn ${requestStatus === 'pending' ? 'pending' : requestStatus === 'accepted' ? 'message' : ''}`}
                  onClick={handleSendRequest}
                >
                  {requestStatus === 'none' ? 'Send Request' :
                    requestStatus === 'pending' ? 'Pending' : 'Message'}
                </button>
              </div>
            </div>
          </div>

          <div className="network-overview-grid">
            <div className="network-overview-card">
              <div className="network-card-icon"><MapPin size={24} /></div>
              <div className="network-card-content">
                <h3>Hospital</h3>
                <p>{profileData?.hospitalName}</p>
              </div>
            </div>
            <div className="network-overview-card">
              <div className="network-card-icon"><Mail size={24} /></div>
              <div className="network-card-content">
                <h3>Email</h3>
                <p>{profileData?.email}</p>
              </div>
            </div>
            <div className="network-overview-card">
              <div className="network-card-icon"><Phone size={24} /></div>
              <div className="network-card-content">
                <h3>Phone</h3>
                <p>{profileData?.phone}</p>
              </div>
            </div>
            <div className="network-overview-card">
              <div className="network-card-icon"><Calendar size={24} /></div>
              <div className="network-card-content">
                <h3>Experience</h3>
                <p>{profileData?.totalExperience}+ Years</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="network-content-section">
          <div className="network-section-header">
            <User size={32} />
            <h2 className="network-section-title">About</h2>
          </div>
          <div className="network-tab-content">
            <div className="network-about-content">
              <p className={expandedBio ? 'expanded' : 'truncated'}>
                {expandedBio ? profileData?.bio : truncateText(profileData?.bio, 200)}
              </p>
              {profileData?.bio?.length > 200 && (
                <button className="network-read-more-btn" onClick={toggleBioExpansion}>
                  {expandedBio ? 'Read Less' : 'Read More'}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        {profileData?.workExperience?.length > 0 ? (
          <section id="experience" className="network-content-section">
            <div className="network-section-header">
              <Briefcase size={32} />
              <h2 className="network-section-title">Experience</h2>
            </div>
            <div className="network-view-experience">
              {profileData?.workExperience?.map((exp) => (
                <div key={exp?.id} className="network-timeline-item">
                  <div className="network-timeline-content">
                    <div className="network-timeline-header">
                      <h3>{exp?.role}</h3>
                      <span className="network-timeline-duration">
                        {exp?.duration?.from} - {exp?.duration?.to}
                      </span>
                    </div>
                    <p className="network-timeline-hospital" title={exp?.hospital}>
                      {exp?.hospital?.length > 50 ? truncateTextShort(exp?.hospital, 50) : exp?.hospital}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section id="experience" className="network-content-section">
            <div className="network-section-header">
              <Briefcase size={32} />
              <h2 className="network-section-title">Experience</h2>
            </div>
            <div className="network-no-data-found">
              <div className="network-no-data-icon">
                <Briefcase size={64} />
              </div>
              <h2>No Data Found</h2>
            </div>
          </section>
        )}

        {/* Education Section */}
        {profileData?.education?.length > 0 ? (
          <section id="education" className="network-content-section">
            <div className="network-section-header">
              <GraduationCap size={32} />
              <h2 className="network-section-title">Education</h2>
            </div>
            <div className="network-education-grid">
              {profileData?.education?.map((edu) => (
                <div key={edu?.id} className="network-education-card">
                  <div className="network-education-icon"><GraduationCap size={24} /></div>
                  <div className="network-education-content">
                    <h3 title={edu?.degree}>
                      {edu?.degree?.length > 60 ? truncateTextShort(edu?.degree, 60) : edu?.degree}
                    </h3>
                    <p title={edu?.university}>
                      {edu?.university?.length > 50 ? truncateTextShort(edu?.university, 50) : edu?.university}
                    </p>
                    <span className="network-education-year">{edu?.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section id="education" className="network-content-section">
            <div className="network-section-header">
              <GraduationCap size={32} />
              <h2 className="network-section-title">Education</h2>
            </div>
            <div className="network-no-data-found">
              <div className="network-no-data-icon">
                <GraduationCap size={64} />
              </div>
              <h2>No Data Found</h2>
            </div>
          </section>
        )}

        {/* Achievements Section */}
        {profileData?.achievements?.length > 0 ? (
          <section id="achievements" className="network-content-section">
            <div className="network-section-header">
              <Award size={32} />
              <h2 className="network-section-title">Achievements & Awards</h2>
            </div>
            <div className="network-achievements-grid">
              {profileData.achievements.map((achievement) => (
                <div key={achievement.id} className="network-achievement-card">
                  <div className="network-achievement-icon"><Award size={24} /></div>
                  <div className="network-achievement-content">
                    <h3 title={achievement.name}>
                      {achievement.name.length > 50 ? truncateTextShort(achievement.name, 50) : achievement.name}
                    </h3>
                    <p title={achievement.organization}>
                      {achievement.organization.length > 40 ? truncateTextShort(achievement.organization, 40) : achievement.organization}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section id="achievements" className="network-content-section">
            <div className="network-section-header">
              <Award size={32} />
              <h2 className="network-section-title">Achievements & Awards</h2>
            </div>
            <div className="network-no-data-found">
              <div className="network-no-data-icon">
                <Award size={64} />
              </div>
              <h2>No Data Found</h2>
            </div>
          </section>
        )}

        {/* Videos Section */}
        {profileData?.videos?.length > 0 ? (
          <section id="videos" className="network-content-section">
            <div className="network-section-header">
              <Video size={32} />
              <h2 className="network-section-title">Videos & Media</h2>
            </div>
            <div className="network-videos-grid">
              {profileData?.videos?.map((video) => {
                const youtubeId = getYouTubeVideoId(video?.url);
                return (
                  <div key={video?.id} className="network-video-card">
                    <div className="network-video-player-container-view">
                      {youtubeId ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${youtubeId}`}
                          title="Profile Video"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="network-video-iframe-container"
                        />
                      ) : (
                        <video controls className="network-video-element-container">
                          <source src={video?.url} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : (
          <section id="videos" className="network-content-section">
            <div className="network-section-header">
              <Video size={32} />
              <h2 className="network-section-title">Videos & Media</h2>
            </div>
            <div className="network-no-data-found">
              <div className="network-no-data-icon">
                <Video size={64} />
              </div>
              <h2>No Data Found</h2>
            </div>
          </section>
        )}

        {/* Gallery Section */}
        {profileData?.gallery?.length > 0 ? (
          <section id="gallery" className="network-content-section">
            <div className="network-section-header">
              <Image size={32} />
              <h2 className="network-section-title">Gallery</h2>
            </div>
            <div className="network-gallery-grid">
              {profileData?.gallery?.map((item) => (
                <div key={item?.id} className="network-gallery-item" onClick={() => openLightbox(item)}>
                  <img src={item?.url} alt={item?.caption} className="network-gallery-image" />
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section id="gallery" className="network-content-section">
            <div className="network-section-header">
              <Image size={32} />
              <h2 className="network-section-title">Gallery</h2>
            </div>
            <div className="network-no-data-found">
              <div className="network-no-data-icon">
                <Image size={64} />
              </div>
              <h2>No Data Found</h2>
            </div>
          </section>
        )}
      </main>

      {/* Lightbox */}
      {selectedImage && (
        <div className="network-lightbox" onClick={closeLightbox}>
          <div className="network-lightbox-content">
            <button className="network-lightbox-close" onClick={closeLightbox}>
              <X size={24} />
            </button>
            <div className="network-lightbox-image-placeholder">
              <Image size={64} />
            </div>
            <p>{selectedImage?.caption}</p>
          </div>
        </div>
      )}

      {/* Custom Centered Alert Modal */}
      {showAlert && (
        <div className="network-custom-alert-overlay">
          <div className="network-custom-alert-modal">
            <div className="network-custom-alert-content">
              <div className="network-custom-alert-icon">
                <CheckCircle size={32} />
              </div>
              <p className="network-custom-alert-message">{alertMessage}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NetworkProfileView;