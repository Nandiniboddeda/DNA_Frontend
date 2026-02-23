import React, { useState, useEffect } from 'react';
import { User, Briefcase, GraduationCap, Award, Video, Image, MapPin, Mail, Phone, Calendar, X, ThumbsUp, Share2, Linkedin, Twitter, Globe, CheckCircle, Edit, ArrowLeft } from 'lucide-react';
import './membersviewprofile.css';
import { AuthContext } from '../../../context/AuthContext';
import doctorDoodle from '../../../assets/doctor-doodle.svg';

const NetworkProfileView = ({ user, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(234);
  const [shareCount, setShareCount] = useState(89);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [expandedBio, setExpandedBio] = useState(false);
  const [requestStatus, setRequestStatus] = useState('none'); // 'none', 'pending', 'accepted'

  // Profile data from the selected user - matching actual database schema
  const profileData = {
    profileImage: user?.profilepic || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    fullName: user?.fullName || user?.name || 'Dr. Name',
    designation: user?.designation || user?.specialty || 'Doctor',
    email: user?.email || 'email@example.com',
    phone: user?.phoneNo || '+1 (555) 123-4567',
    bio: user?.bio || 'Doctor biography will be displayed here.',
    hospitalName: user?.hospitalName || '',
    introVideo: user?.profile?.introVideo || '',
    totalExperience: user?.profile?.yearsOfExperience || 0,
    workExperience: user?.profile?.experience ? user.profile.experience.map(exp => ({
      id: exp._id || Date.now(),
      role: exp.jobTitle || user?.designation || 'Doctor',
      hospital: exp.hospital || '',
      duration: { 
        from: exp.from || '', 
        to: exp.to || '' 
      }
    })) : [],
    education: user?.profile?.education?.length
      ? user.profile.education.map((edu, index) => ({
        id: edu._id || index,
        degree: edu.degree || '',
        university: edu.university || '',
        year: edu.year || ''
      }))
      : [],
    achievements: user?.profile?.achievements?.length
      ? user.profile.achievements.map((ach, index) => ({
        id: ach._id || index,
        name: ach.achievementsName || '',
        organization: ach.issuingOrganization || '',
        image: ach.achievementsImages || ''
      }))
      : [],
    videos: user?.profile?.mediaUpload
      ? user.profile.mediaUpload
        .filter(item => item.type === "video")
        .map(video => ({
          id: video._id,
          title: "Video Content",
          url: video.url
        }))
      : [],
    gallery: user?.profile?.mediaUpload
      ? user.profile.mediaUpload
        .filter(item => item.type === "image")
        .map(img => ({
          id: img._id,
          url: img.url,
          caption: "Gallery Image"
        }))
      : [],
  };

  const truncateText = (text, maxLength = 200) => {
    if (text.length <= maxLength) {
      return text;
    }
    return text.slice(0, maxLength) + '...';
  };

  const truncateTextShort = (text, maxLength = 100) => {
    if (text.length <= maxLength) {
      return text;
    }
    return text.slice(0, maxLength) + '...';
  };

  const toggleBioExpansion = () => {
    setExpandedBio(!expandedBio);
  };

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const showCenteredAlert = (message) => {
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 2000);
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
    console.log(`Sharing to ${platform}`);
  };

  const handleSendRequest = () => {
    if (requestStatus === 'none') {
      setRequestStatus('pending');
      showCenteredAlert('Request sent successfully!');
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

  return (
    <div className="view-profile-container">
      {/* Back Button */}
      <button className="back-profile-btn" onClick={onClose}>
        <ArrowLeft size={16} />
        Back
      </button>
      
      {/* Main Content Only - No Sidebar */}
      <main className="main-content-only">
        {/* Overview Section */}
        <section id="overview" className="content-section">
          <div className="section-header">
            <div className="profile-header-row">
              <div className="sidebar-header">
                <div className="profile-image-container-member">
                  {profileData.profileImage ? (
                    <img src={profileData.profileImage}
                      alt="Profile" className="profile-image" />
                  ) : (
                    <div className="profile-image-placeholder">
                      <User size={64} />
                    </div>
                  )}
                </div>
                <div className="profile-text-info">
                  <h2 className="doctor-view-name">{profileData.fullName}</h2>
                  <p className="doctor-view-designation">{profileData.designation}</p>
                </div>
              </div>

              {/* Intro Video */}
              {profileData.introVideo && (
                <div className="network-intro-video-container-view">
                  <div className="video-player-container-view">
                    {profileData.introVideo.includes('youtube.com') || profileData.introVideo.includes('youtu.be') ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${getYouTubeVideoId(profileData.introVideo)}`}
                        title="Intro Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="video-iframe-container"
                      />
                    ) : (
                      <video controls className="video-element-container">
                        <source src={profileData.introVideo} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="overview-grid">
            <div className="overview-card">
              <div className="card-icon">
                <MapPin size={24} />
              </div>
              <div className="card-content">
                <h3>Hospital</h3>
                <p>{profileData.hospitalName}</p>
              </div>
            </div>

            <div className="overview-card">
              <div className="card-icon">
                <Mail size={24} />
              </div>
              <div className="card-content">
                <h3>Email</h3>
                <p>{profileData.email}</p>
              </div>
            </div>

            <div className="overview-card">
              <div className="card-icon">
                <Phone size={24} />
              </div>
              <div className="card-content">
                <h3>Phone</h3>
                <p>{profileData.phone}</p>
              </div>
            </div>

            <div className="overview-card">
              <div className="card-icon">
                <Calendar size={24} />
              </div>
              <div className="card-content">
                <h3>Experience</h3>
                <p>{profileData.totalExperience}+ Years</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="content-section">
          <div className="network-section-header">
            <User size={32} />
            <h2 className="section-title">About</h2>
          </div>

          <div className="tab-content">
            <div className="about-content">
              <p className={expandedBio ? 'expanded' : 'truncated'}>
                {expandedBio ? profileData.bio : truncateText(profileData.bio, 200)}
              </p>
              {profileData.bio.length > 200 && (
                <button 
                  className="read-more-btn" 
                  onClick={toggleBioExpansion}
                >
                  {expandedBio ? 'Read Less' : 'Read More'}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        {profileData.workExperience.length > 0 && (
          <section id="experience" className="content-section">
            <div className="network-section-header">
              <Briefcase size={32} />
              <h2 className="section-title">Experience</h2>
            </div>
            <div className="view-experience">
              {profileData.workExperience.map((exp, index) => (
                <div key={exp.id} className="timeline-item">
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h3>{exp.role}</h3>
                      <span className="timeline-duration">
                        {exp.duration.from} - {exp.duration.to}
                      </span>
                    </div>
                    <p className="timeline-hospital" title={exp.hospital}>
                      {exp.hospital.length > 50 ? truncateTextShort(exp.hospital, 50) : exp.hospital}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education Section */}
        {profileData.education.length > 0 && (
          <section id="education" className="content-section">
          <div className="section-header">
              <GraduationCap size={32} />
              <h2 className="section-title">Education</h2>
            </div>
            <div className="education-grid">
              {profileData.education.map((edu) => (
                <div key={edu.id} className="education-card">
                  <div className="education-icon">
                    <GraduationCap size={24} />
                  </div>
                  <div className="education-content">
                    <h3 title={edu.degree}>
                      {edu.degree.length > 60 ? truncateTextShort(edu.degree, 60) : edu.degree}
                    </h3>
                    <p title={edu.university}>
                      {edu.university.length > 50 ? truncateTextShort(edu.university, 50) : edu.university}
                    </p>
                    <span className="education-year">{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Achievements Section */}
        {profileData.achievements.length > 0 && (
          <section id="achievements" className="content-section">
          <div className="section-header">
              <Award size={32} />
              <h2 className="section-title">Achievements & Awards</h2>
            </div>
            <div className="achievements-grid">
              {profileData.achievements.map((achievement) => (
                <div key={achievement.id} className="achievement-card">
                  <div className="achievement-icon">
                    <Award size={24} />
                  </div>
                  <div className="achievement-content">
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
        )}

        {/* Videos Section */}
        {profileData.videos.length > 0 && (
          <section id="videos" className="content-section">
          <div className="section-header">
              <Video size={32} />
              <h2 className="section-title">Videos & Media</h2>
            </div>
            <div className="videos-grid">
              {profileData.videos.map((video) => {
                const youtubeId = getYouTubeVideoId(video.url);

                return (
                  <div key={video.id} className="video-card">
                    <div className="video-player-container-view">
                      {youtubeId ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${youtubeId}`}
                          title="Profile Video"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="video-iframe-container"
                        />
                      ) : (
                        <video controls className="video-element-container">
                          <source src={video.url} type="video/mp4" />
                          Your browser does not support video tag.
                        </video>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Gallery Section */}
        {profileData.gallery.length > 0 && (
          <section id="gallery" className="content-section">
            <div className="section-header">
              <Image size={32} />
              <h2 className="section-title">Gallery</h2>
            </div>
            <div className="gallery-grid">
              {profileData.gallery.map((item, index) => (
                <div key={item.id} className="gallery-item" onClick={() => openLightbox(item)}>
                  <img
                    src={item.url}
                    alt={item.caption}
                    className="gallery-image"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-content">
            <button className="lightbox-close" onClick={closeLightbox}>
              <X size={24} />
            </button>
            <div className="lightbox-image-placeholder">
              <Image size={64} />
            </div>
            <p>{selectedImage.caption}</p>
          </div>
        </div>
      )}

      {/* Custom Centered Alert Modal */}
      {showAlert && (
        <div className="custom-alert-overlay">
          <div className="custom-alert-modal">
            <div className="custom-alert-content">
              <div className="custom-alert-icon">
                <CheckCircle size={32} />
              </div>
              <p className="custom-alert-message">{alertMessage}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NetworkProfileView;
