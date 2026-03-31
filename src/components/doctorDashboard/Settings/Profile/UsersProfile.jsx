import React, { useState, useRef } from 'react';
import './UsersProfile.css';
import DNALogo from '../../Common/DNALogo';
import { MediaPopup } from './MediaPopup';
import ProfileIcon from '../../Common/ProfileIcon';
import { User, X } from 'lucide-react';
import { useAuth } from '../../../../context/AuthContext';
import { IoMdShare } from 'react-icons/io';
import { BiLike } from 'react-icons/bi';
import { FaRegBell } from "react-icons/fa";
import { LiaEdit } from "react-icons/lia";
import { useNavigate } from 'react-router-dom';

export default function UsersProfile({ profileData, fromShareView }) {
    const { user, logout, authUser } = useAuth();
    const currentUser = user || authUser; // Use either user or authUser
    const navigate = useNavigate();
    
    console.log("career achivment", profileData)
    const [playIntro, setPlayIntro] = useState(true);
    const [activeTab, setActiveTab] = useState("About");
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
    const [isPhotoHovered, setIsPhotoHovered] = useState(false);
    const [isVideoHovered, setIsVideoHovered] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupContent, setPopupContent] = useState("");
    const [showMediaPopup, setShowMediaPopup] = useState(false);
    const [mediaItems, setMediaItems] = useState([]);
    const [mediaInitialIndex, setMediaInitialIndex] = useState(0);
    const iframeRef = useRef(null);
    const sectionRef = useRef(null);
    const [isLiked, setIsLiked] = useState(false);
    const [isBioExpanded, setIsBioExpanded] = useState(false); 
    const [showTabs, setShowTabs] = useState(false);
    const [showCareerAchievements, setShowCareerAchievements] = useState(false); 

    // ── Row Component ───────────────────────────────────────────────────────────────
    function CollabRow({ row, isLast }) {
        const [hovered, setHovered] = React.useState(false);

        return (
            <div
                className={`cr-data-row ${hovered ? 'cr-hover' : ''}`}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* DOCTOR */}
                <div className="cr-doctor-cell cr-col-doctor">
                    <div className="cr-avatar-new">
                        {row.initials}
                    </div>
                    <span className="cr-doctor-name">
                        {row.doctor}
                    </span>
                </div>

                {/* SPECIALTY */}
                <div className="cr-specialty-text cr-col-specialty">
                    {row.specialty}
                </div>

                {/* STATUS */}
                <div className={`cr-status-text cr-col-status ${row.status === "Accepted" ? "cr-status-accepted" : "cr-status-pending"}`}>
                    {row.status}
                </div>
            </div>
        );
    }

    // Use profileData from props or fallback to sample data
    const p = profileData ||  {
        fullName: "Dr. K.V.N.N Santosh Murthy",
        profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face",
        gallery: [
            { url: "https://images.unsplash.com/photo-1559839734-1b21d8a7c100?w=400&h=300&fit=crop" },
            { url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop" }
        ],
        videos: [
            { url: "https://youtu.be/0cI25nBNy2s?si=Dl8fcgYEvLLAUbMK", title: "Introduction Video" }
        ],
        specialties: ["Limb Salvage", "Wound Surgery", "Reconstruction"],
        hospitalName: "Apollo Hospitals",
        designation: "International Limb Salvage Advanced Wound Surgeon",
        location: "Hyderabad, India"
    };

    const TABS = ["About", "Experience", "Education", "Photos", "Videos"];

    const stats = [
        { label: "Total Connections", value: "2,450", delta: "+12%" },
        { label: "Successful Referrals", value: "842", delta: "+5%" },
        { label: "Active Chapters", value: "3", delta: null },
        { label: "Publications", value: "18", delta: "+2" },
    ];

    const chapters = [
        {
            id: 1,
            name: "Hyderabad Core Network",
            role: "Chapter President",
            members: 124,
            badge: "Admin",
            isAdmin: true,
        },
        {
            id: 2,
            name: "South India Surgeons Alliance",
            role: "Senior Member",
            members: 850,
            badge: null,
            isAdmin: false,
        },
        {
            id: 3,
            name: "Global Wound Care Innovators",
            role: "Contributor",
            members: 3200,
            badge: null,
            isAdmin: false,
        },
    ];

    // ── Career Achievements Data ─────────────────────────────────────────────────────
    const careerAchievements = p?.achievements || [
        {
            id: 1,
            title: "National Healthcare Excellence Award",
            icon: "award",
            organization: "Indian Medical Association",
            description: "Recognized for pioneering amputation-free care techniques in South India.",
            year: "2023",
        },
        {
            id: 2,
            title: "Chief Medical Officer",
            icon: null,
            organization: "AWH Clinics",
            description: "Appointed as Chairman and leading provider of advanced wound healing solutions.",
            year: "2021",
        },
        {
            id: 3,
            title: "International Fellowship",
            icon: null,
            organization: "Global Wound Care Society",
            description: "Completed advanced fellowship in limb salvage procedures.",
            year: "2018",
        },
        {
            id: 4,
            title: "MS General Surgery",
            icon: null,
            organization: "Osmania Medical College",
            description: "Graduated with honors, specializing in trauma and emergency surgery.",
            year: "2010",
        },
    ];

    const collaborationRequests = [
        {
            id: 1,
            doctor: "Dr. Ananya Sharma",
            initials: "A",
            specialty: "Endocrinologist",
            status: "Pending",
        },
        {
            id: 2,
            doctor: "Dr. Rajesh Kumar",
            initials: "R",
            specialty: "Orthopedic Surgeon",
            status: "Accepted",
        },
        {
            id: 3,
            doctor: "Dr. Emily Chen",
            initials: "E",
            specialty: "Research Scientist",
            status: "Pending",
        },
    ];

    const expertiseSkills = p.skills || [
        "Advanced Wound Care",
        "Diabetic Foot Management",
        "Burns Treatment",
        "Trauma Surgery",
        "HBOT Therapy",
        "Laser Therapy",
        "Stem Cell Therapy",
    ];

    const languages = p.languages || [
        "English (Native)",
        "Hindi (Fluent)",
        "Telugu (Native)",
    ];

    const activityFeed = [
        {
            id: 1,
            author: "Dr. Varun",
            avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face",
            time: "2 days ago",
            content: "Excited to share our recent success rate using human mesenchymal stem cells for severe diabetic foot ulcers. The healing timeline has been reduced by 40%.",
            likes: 142,
            comments: 28,
            event: null,
        },
        {
            id: 2,
            author: "Dr. Root",
            avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7",
            time: "1 week ago",
            content: "Speaking at the upcoming International Limb Salvage Conference 2023 in Dubai. Looking forward to connecting with global experts.",
            likes: 356,
            comments: 45,
            event: {
                title: "International Limb Salvage Conference",
                location: "Dubai World Trade Centre",
            },
        },
        {
            id: 3,
            author: "Dr. Roy",
            avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54",
            time: "2 weeks ago",
            content: "Successfully collaborated with Dr. Sharma on a complex trauma case. Great teamwork across specialties!",
            likes: 89,
            comments: 12,
            event: null,
        },
    ];

    const photoCount = p.gallery?.length || 0;
    const videoCount = p.videos?.length || 0;

    const getYouTubeId = (url) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?]+)/);
    return match ? match[1] : '';
};

    const getDriveId = (url) => {
        const match = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
        return match ? match[1] : '';
    };

    /* ── timeline ── */
    const TimelineItem = ({ top, sub, meta, last }) => (
        <div style={{ display: "flex", gap: 14, marginBottom: last ? 0 : 20, justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 14, flex: 1 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 5 }}>
                    <div style={{ 
                        width: 10, 
                        height: 10, 
                        borderRadius: "50%", 
                        border: "2px solid #f51818ff", 
                        background: "transparent", 
                        flexShrink: 0 
                    }} />
                    {!last && <div style={{ flex: 1, width: 1, background: "#333", marginTop: 4 }} />}
                </div>
                <div style={{ paddingBottom: last ? 0 : 4 }}>
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>{top}</div>
                    <div style={{ color: "gray", fontSize: 15, marginTop: 2 }}>{sub}</div>
                </div>
            </div>
            <div style={{ 
                backgroundColor: "rgba(166, 22, 22, 0.2)", 
                color: "#dc2626", 
                padding: "4px 12px", 
                borderRadius: "20px", 
                fontSize: 14, 
                fontWeight: 600,
                whiteSpace: "nowrap"
            }}>
                {meta}
            </div>
        </div>
    );

    const handleShare = () => {
        const shareUrl = window.location.href;
        const shareText = `Check out ${p.fullName}'s profile - ${p.designation || 'Medical Professional'}`;
        
        if (navigator.share) {
            navigator.share({
                title: `${p.fullName}'s Profile`,
                text: shareText,
                url: shareUrl
            }).catch(err => console.log('Error sharing:', err));
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(`${shareText} ${shareUrl}`).then(() => {
                alert('Profile link copied to clipboard!');
            }).catch(err => console.log('Error copying to clipboard:', err));
        }
    };

    const handleEditProfile = () => {
        navigate("/edit-profile");
    };

    const handleLikeToggle = () => {
        setIsLiked(!isLiked);
    };
    const handleNavClick = (link) => {
        setPopupContent(link);
        setShowPopup(true);
    };

    const closePopup = () => {
        setShowPopup(false);
        setPopupContent("");
    };

    const handleMediaPopup = (type) => {
        let items = [];
        
        if (type === 'Photos') {
            items = (p.gallery || []).map((photo, index) => ({
                id: `photo-${index}`,
                url: photo.url,
                type: 'image',
                caption: `Photo ${index + 1}`
            }));
        } else if (type === 'Videos') {
            items = (p.videos || []).map((video, index) => ({
                id: `video-${index}`,
                url: video.url,
                type: 'video',
                caption: video.title || `Video ${index + 1}`
            }));
        }
        
        setMediaItems(items);
        setMediaInitialIndex(0);
        setShowMediaPopup(true);
    };

    const closeMediaPopup = () => {
        setShowMediaPopup(false);
        setMediaItems([]);
        setMediaInitialIndex(0);
    };

    const getPopupContent = () => {
        switch(popupContent) {
            case 'About':
                return (
                    <div>
                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>About</h3>
                        <p style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                            {p.bio || `Dr ${p.fullName} is a highly qualified medical professional based in ${p.location?.split(',')[0] || 'Hyderabad'} with extensive experience in ${p.specialties?.join(', ') || 'advanced medical care'}. ${p.hospitalName ? `Currently practicing at ${p.hospitalName}.` : ''} Committed to providing comprehensive care for patients and utilizing advanced medical techniques and innovative approaches for optimal patient outcomes.`}
                        </p>
                    </div>
                );
            case 'Experience':
                return (
                    <div style={{
                        padding: "16px",
                        border: "2px solid #666",
                        borderRadius: "12px",
                        backgroundColor: "rgba(166, 22, 22, 0.08)"
                    }}>
                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Experience</h3>
                        {p.workExperience?.length
                            ? p.workExperience.map((e, i) => (
                                <TimelineItem key={e.id} top={e.role} sub={e.hospital} meta={`${e.duration?.from} — ${e.duration?.to}`} last={i === p.workExperience.length - 1} />
                            ))
                            : <p style={{ color: "#666", fontSize: 13 }}>No experience listed.</p>}
                    </div>
                );
            case 'Education':
                return (
                    <div style={{
                        padding: "16px",
                        border: "2px solid #666",
                        borderRadius: "12px",
                        backgroundColor: "rgba(166, 22, 22, 0.08)"
                    }}>
                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Education</h3>
                        {p.education?.length
                            ? p.education.map((e, i) => (
                                <TimelineItem key={e.id} top={e.degree} sub={e.university} meta={e.year} last={i === p.education.length - 1} />
                            ))
                            : <p style={{ color: "#666", fontSize: 13 }}>No education listed.</p>}
                    </div>
                );
            case 'Video':
                return (
                    <div>
                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Video Gallery</h3>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
                            {p.videos?.map((video, index) => (
                                <div key={index} style={{ position: "relative", borderRadius: "8px", overflow: "hidden", background: "#1a1a1a" }}>
                                    <iframe
                                        width="100%"
                                        height="200"
                                        src={video.url?.includes("youtube.com") || video.url?.includes("youtu.be")
                                            ? `https://www.youtube.com/embed/${getYouTubeId(video.url)}` 
                                            : video.url?.includes("drive.google.com")
                                                ? `https://drive.google.com/file/d/${getDriveId(video.url)}/preview` 
                                                : ""}
                                        allow="autoplay; encrypted-media; fullscreen"
                                        allowFullScreen
                                        title={video.title}
                                        style={{ border: "none" }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Photo':
                return (
                    <div>
                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Photo Gallery</h3>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "16px" }}>
                            {p.gallery?.map((photo, index) => (
                                <div key={index} style={{ position: "relative", borderRadius: "8px", overflow: "hidden", background: "#1a1a1a" }}>
                                    <img 
                                        src={photo.url} 
                                        alt={`Gallery photo ${index + 1}`}
                                        style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };
    
    const vid = getYouTubeId(p.videos[0]?.url || '');
    const driveId = getDriveId(p.videos[0]?.url || '');
    const isYouTube = !!vid;

    return (
        <div style={{ minHeight: "100vh", overflow: "auto" }}>
            <nav className="usersprofile-nav">
                <div className="usersprofile-nav-container">
                    {/* Logo */}
                    <div className="usersprofile-logo">
                        <DNALogo size={99}/>
                    </div>

                    {/* Search */}
                    <div className="usersprofile-search-wrapper">
                        <div className="usersprofile-search-icon">
                            <svg className="usersprofile-search-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search doctors..."
                            className="usersprofile-search-input"
                        />
                    </div>

                    {/* Right */}
                    <div className="usersprofile-nav-right">
                        {/* Bell */}
                        <div className="usersprofile-bell-wrapper">
                            <FaRegBell size={25} />
                            
                        </div>

                        {/* Avatar */}
                        <div className="usersprofile-avatar-wrapper">
                            {(p?.profileImage || p?.profilepic) ? (
                                <img
                                    src={p?.profileImage || p?.profilepic}
                                    alt="Profile"
                                    className="usersprofile-avatar-img"
                                />
                            ) : (
                                <div className="usersprofile-avatar-placeholder">
                                    <User className="usersprofile-avatar-icon" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* HERO */}
            <div className="usersprofile-hero">
                <div className="usersprofile-hero-container">
                    {/* Name */}
                    <div className="usersprofile-name-section">
                        <h1 className="usersprofile-doctor-name">
                            {p.fullName}
                        </h1>

                        {/* Verified */}
                        <button className="usersprofile-verified-btn">
                            <svg className="usersprofile-verified-icon" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            </svg>
                        </button>
                    </div>

                    {/* Info Row */}
                    <div className="usersprofile-info-row">
                        <p className="usersprofile-specialization">
                            {p.designation || p.specialties?.join(', ') || 'International Limb Salvage Advanced Wound Surgeon'}
                        </p>

                        {/* Right side content */}
                        <div className="usersprofile-right-content">
                            <div className="usersprofile-location">
                                <svg className="usersprofile-location-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>{p.location || 'Hyderabad, India'}</span>
                            </div>

                            {/* Nav */}
                            <div className="usersprofile-nav-links">
                                {['About', 'Experience', 'Education', 'Video', 'Photo'].map((link) => (
                                    <button
                                        key={link}
                                        className="usersprofile-nav-link"
                                        onClick={() => handleNavClick(link)}
                                    >
                                        {link}
                                    </button>
                                ))}
                            </div>
                            
                            
                            {/* Edit Profile - Only show when viewing own profile */}
                            {currentUser && profileData && (
                                (currentUser._id === profileData._id || 
                                 currentUser.id === profileData.id || 
                                 currentUser.email === profileData.email) && (
                                    <div className="usersprofile-share-section">
                                        <button className="usersprofile-share-btn" onClick={handleEditProfile}>
                                            <LiaEdit size={18}/>
                                        </button>
                                    </div>
                                )
                            )}
                            {/* Share */}
                            <div className="usersprofile-share-section">
                                <button className="usersprofile-share-btn" onClick={handleShare}>
                                    <IoMdShare />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ══ TOP SECTION ══ */}
                    <div className="dpc-top-section">

                        {/* ── 3-col: photo | video | right panels ── */}
                        <div className="dpc-top-container flex! flex-col! md:flex-row! h-fit!  lg:h-[55vh]! xl:h-[55vh]!" style={{ display: "flex", gap: 8, alignItems: "stretch", height: "55vh" }}>

                            {/* PHOTO */}
                            <img
                                className="dpc-photo flex mx-auto! w-full! object-contain! md:object-cover!  rounded-[10px]! md:rounded-0  md:w-[22%]!"
                                src={p.profileImage}
                                alt={p.fullName}
                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face"; }}
                                style={{ width: "22%", minWidth: 130, height: "100%", objectFit: "cover", objectPosition: "top", flexShrink: 0, display: "block", borderRadius: "10px" }}
                            />


                            {/* VIDEO — dominant center, exactly like IMDb */}
                            <div
                                className="dpc-video-container w-full! flex items-center"
                                style={{ background: "#000", borderRadius: 10, overflow: "hidden", position: "relative", cursor: "pointer" }}
                                onClick={() => !playIntro && setPlayIntro(true)}>

                                {playIntro && (vid || driveId)
                                    ? isYouTube
                                        ? <iframe
                                            ref={iframeRef}
                                            width="100%"
                                            src={`https://www.youtube.com/embed/${vid}?autoplay=1&mute=1&loop=1&playlist=${vid}&rel=0&modestbranding=1&showinfo=0&controls=0&iv_load_policy=3&disablekb=1&fs=0`}
                                            allow="autoplay; encrypted-media"
                                            allowFullScreen
                                            className="dpc-video-iframe aspect-video! h-auto! md:aspect-auto! md:h-full! "

                                        />
                                        : <iframe
                                            width="100%"
                                            src={`https://drive.google.com/file/d/${driveId}/preview?autoplay=1`}
                                            allow="autoplay"
                                            allowFullScreen
                                            title="Intro"
                                            className="dpc-video-iframe aspect-video! h-auto! md:aspect-auto! md:h-full! "

                                        />
                                    : <>
                                        {(vid || driveId) && (
                                            <>
                                                {isYouTube
                                                    ? <iframe
                                                        ref={iframeRef}
                                                        width="100%"
                                                        height="100%"
                                                        src={`https://www.youtube.com/embed/${vid}?autoplay=1&mute=1&loop=1&playlist=${vid}&rel=0&modestbranding=1&showinfo=0&controls=0&iv_load_policy=3&disablekb=1&fs=0`}
                                                        allow="autoplay; encrypted-media"
                                                        allowFullScreen
                                  className="dpc-video-iframe aspect-video! h-auto! md:aspect-auto! md:h-full! "
                                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                                                    />
                                                    : <iframe
                                                        width="100%"
                                                        height="100%"
                                                        src={`https://drive.google.com/file/d/${driveId}/preview?autoplay=1`}
                                                        allow="autoplay"
                                                        allowFullScreen
                                                        title="Intro"
                                  className="dpc-video-iframe aspect-video! h-auto! md:aspect-auto! md:h-full! "
                                                        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                                                    />
                                                }
                              {/* Overlay controls */}
                              <div className="dpc-three-dots-menu" style={{ position: "absolute", top: 10, right: 10, display: "flex", gap: 2, zIndex: 10 }}>
                                {[0, 1, 2].map((i) => <div key={i} style={{ width: 4, height: 4, borderRadius: "50%", background: "#ccc" }} />)}
                              </div>
                              <div className="dpc-like-heart" style={{ position: "absolute", bottom: 14, right: 14, display: "flex", gap: 14, alignItems: "center", zIndex: 10 }}>
                                <span style={{ fontSize: 13, color: "#ccc", display: "flex", alignItems: "center", gap: 5 }}>
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#ccc"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" /></svg>
                                  19
                                </span>
                                <span style={{ fontSize: 13, color: "#f5c518", display: "flex", alignItems: "center", gap: 5 }}>
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#f5c518"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                                  12
                                </span>
                              </div>
                                            </>
                                        )}
                                    </>
                                }
                            </div>

                            {/* RIGHT PANELS: Videos + Photos stacked vertically */}
                            <div className="dpc-rp-wrap hidden! md:block! gap-[2%]!" style={{ display: "flex", flexDirection: "column", gap: "2%", width: "20%", flexShrink: 0 }}>


                          {/* Photos */}
                          <div
                            className="dpc-rpanel dpc-rp h-[49%]!"
                            onClick={() => handleMediaPopup('Photos')}
                            style={{ flex: 1, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", border: "1px solid #2a2a2a", padding: 14, transition: "border-color 0.2s, background 0.2s", minHeight: 130, background: isPhotoHovered ? "transparent" : "#111" }}
                            onMouseEnter={() => setIsPhotoHovered(true)}
                            onMouseLeave={() => setIsPhotoHovered(false)}>
                            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: isPhotoHovered ? 1 : 0.8, transition: "opacity 0.2s" }}>
                              <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                            </svg>
                            <div style={{ fontSize: 13, fontWeight: 700, color: "#e5e5e5", letterSpacing: 1, opacity: isPhotoHovered ? 1 : 0.8, transition: "opacity 0.2s" }}>{photoCount} PHOTOS</div>
                          </div>
                          {/* Videos */}
                          <div className="dpc-rpanel dpc-rp h-[49%]" onClick={() => handleMediaPopup('Videos')}
                            style={{ flex: 1, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", border: "1px solid #2a2a2a", padding: 14, transition: "border-color 0.2s, background 0.2s", minHeight: 130, background: isVideoHovered ? "transparent" : "111" }}
                            onMouseEnter={() => setIsVideoHovered(true)}
                            onMouseLeave={() => setIsVideoHovered(false)}>
                            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: isVideoHovered ? 1 : 0.8, transition: "opacity 0.2s" }}>
                              <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                            </svg>
                            <div style={{ fontSize: 13, fontWeight: 700, color: "#e5e5e5", letterSpacing: 1, opacity: isVideoHovered ? 1 : 0.8, transition: "opacity 0.2s" }}>{videoCount} VIDEOS</div>
                          </div>


                        </div>
                      </div>
                    
                      {/* ── Bio and Stats Section ── */}
                      <div className="up-bio-stats-wrapper">
                        <div className="up-bio-stats-container">
                          
                          {/* Bio + Actions */}
                          <div className="up-bio-section">
                            <div className="up-bio-content">
                              <p className={`up-bio-text ${!isBioExpanded ? 'up-bio-collapsed' : ''}`}>
                                  {p.bio || `Dr ${p.fullName} is a highly qualified medical professional based in ${p.location?.split(',')[0] || 'Hyderabad'} with extensive experience in ${p.specialties?.join(', ') || 'advanced medical care'}. ${p.hospitalName ? `Currently practicing at ${p.hospitalName}.` : ''} Committed to providing comprehensive care for patients and utilizing advanced medical techniques and innovative approaches for optimal patient outcomes.`}
                              </p>
                              
                              {/* Read More Button */}
                              <button 
                                className="up-read-more-btn" 
                                onClick={() => setIsBioExpanded(!isBioExpanded)}
                              >
                                {isBioExpanded ? 'Read Less' : 'Read More'}
                              </button>
                            </div>

                                    <div className="up-bio-actions">
                                        <button className="up-connect-btn">
                                            <span className="up-connect-plus">+</span>
                                            Connect
                                        </button>
                                        <button 
                                            className={`up-like-btn ${isLiked ? 'up-like-btn-liked' : ''}`}
                                            aria-label="Like"
                                            onClick={handleLikeToggle}
                                        >
                                          <BiLike />
                                        </button>
                                    </div>
                                </div>

                                {/* Stats Grid */}
                                <div className="up-stats-grid">
                                    {stats.map((stat) => (
                                        <div className="up-stat-card" key={stat.label}>
                                            <div className="up-stat-label">{stat.label}</div>
                                            <div className="up-stat-value-row">
                                                <span className="up-stat-number">{stat.value}</span>
                                                {stat.delta && (
                                                    <span className="up-stat-delta">{stat.delta}</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                            </div>
                        </div>

                        {/* ── Tab navigation ── */}
                        <div ref={sectionRef} className="dpc-scroll gap-1 overflow-scroll!" style={{ display: "flex", overflowX: "auto", borderBottom: "1px solid #2a2a2a", marginTop: 20 }}>
                            <div className="flex">
                                {TABS.map((t) => (
                                    <button key={t} className="dpc-tab" onClick={() => setActiveTab(t)}
                                        style={{ padding: "11px 16px", fontSize: 16, fontWeight: activeTab === t ? 700 : 400, color: activeTab === t ? "#fff" : "#999", background: "none", border: "none", borderBottom: activeTab === t ? "3px solid #eb3a12ff" : "3px solid transparent", cursor: "pointer", letterSpacing: 0.3, whiteSpace: "nowrap", transition: "color 0.15s", outline: "none", }}>
                                        {t}
                                    </button>
                                ))}
                            </div>
                            <div style={{ display: "flex", alignItems: "center", marginLeft: "auto", gap: "8px" }}>
                                <button 
                                    onClick={() => {
                                        setShowTabs(!showTabs);
                                        setShowCareerAchievements(!showTabs);
                                    }}
                                    style={{ 
                                        padding: "8px 12px", 
                                        background: "none", 
                                        border: "1px solid #666", 
                                        borderRadius: "6px", 
                                        color: "#fff", 
                                        cursor: "pointer", 
                                        fontSize: "18px", 
                                        fontWeight: "bold",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        minWidth: "36px",
                                        height: "36px"
                                    }}
                                >
                                    {showTabs ? "−" : "+"}
                                </button>
                            </div>
                        </div>

                      {/* ── Tab Content (two-column layout) ── */}
                        {showTabs && (
                        <div className="dpc-two-col-layout">

                            {/* LEFT: changing tab content + Download CV */}
                            <div className="dpc-tab-left">
                                <div className="dpc-tab-content" style={{ padding: "20px", minHeight: "300px", maxHeight: "500px", overflowY: "auto", background: "#111111",borderradius:"12px 0px 0px 0px" ,borderBottom: "1px solid #2a2a2a" }}>
                                    {activeTab === "About" && (
                                        <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                            <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>About</h3>
                                            <div className="dpc-about-card">
                                                <p className="dpc-about-text">
                                                    {p.bio || `Dr. ${p.fullName} is a visionary in field of advanced wound care, dedicated to pioneering techniques that prevent amputations and restore quality of life for patients with severe traumas and diabetic complications. With a foundation built on rigorous training at Osmania Medical College and international fellowships, he has consistently pushed the boundaries of standard surgical practices.`}
                                                </p>
                                                {p.bio2 && (
                                                    <p className="dpc-about-text" style={{ marginTop: 14 }}>
                                                        {p.bio2}
                                                    </p>
                                                )}
                                                {!p.bio && (
                                                    <p className="dpc-about-text" style={{ marginTop: 14 }}>
                                                        His current focus lies in the application of human mesenchymal stem cells and Hyperbaric Oxygen Therapy (HBOT), leading clinical trials that have shown unprecedented healing rates in chronic ulcers. Beyond the operating room, Dr. Murthy is a passionate educator, regularly speaking at global symposiums and training the next generation of limb salvage specialists through the DNA network.
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === "Experience" && (
                                        <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                            <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Experience</h3>
                                            {p.workExperience?.length
                                                ? p.workExperience.map((e, i) => (
                                                    <TimelineItem key={e.id} top={e.role} sub={e.hospital} meta={`${e.duration?.from} — ${e.duration?.to}`} last={i === p.workExperience.length - 1} />
                                                ))
                                                : <p style={{ color: "#666", fontSize: 13 }}>No experience listed.</p>}
                                        </div>
                                    )}

                                    {activeTab === "Education" && (
                                        <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                            <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Education</h3>
                                            {p.education?.length
                                                ? p.education.map((e, i) => (
                                                    <TimelineItem key={e.id} top={e.degree} sub={e.university} meta={e.year} last={i === p.education.length - 1} />
                                                ))
                                                : <p style={{ color: "#666", fontSize: 13 }}>No education listed.</p>}
                                        </div>
                                    )}

                                    {activeTab === "Photos" && (
                                        <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                            <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Photo Gallery</h3>
                                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "16px" }}>
                                                {p.gallery?.map((photo, index) => (
                                                    <div 
                                                        key={index} 
                                                        style={{ position: "relative", borderRadius: "8px", overflow: "hidden", background: "#1a1a1a", cursor: "pointer" }}
                                                        onClick={() => {
                                                            const items = (p.gallery || []).map((p, i) => ({
                                                                id: `photo-${i}`,
                                                                url: p.url,
                                                                type: 'image',
                                                                caption: `Photo ${i + 1}`
                                                            }));
                                                            setMediaItems(items);
                                                            setMediaInitialIndex(index);
                                                            setShowMediaPopup(true);
                                                        }}
                                                    >
                                                        <img
                                                            src={photo.url}
                                                            alt={`Gallery photo ${index + 1}`}
                                                            style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === "Videos" && (
                                        <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                            <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Video Gallery</h3>
                                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
                                                {p.videos?.map((video, index) => (
                                                    <div 
                                                        key={index} 
                                                        style={{ position: "relative", borderRadius: "8px", overflow: "hidden", background: "#1a1a1a", cursor: "pointer" }}
                                                        onClick={() => {
                                                            const items = (p.videos || []).map((v, i) => ({
                                                                id: `video-${i}`,
                                                                url: v.url,
                                                                type: 'video',
                                                                caption: v.title || `Video ${i + 1}`
                                                            }));
                                                            setMediaItems(items);
                                                            setMediaInitialIndex(index);
                                                            setShowMediaPopup(true);
                                                        }}
                                                    >
                                                        <iframe
                                                            width="100%"
                                                            height="200"
                                                            src={video.url?.includes("youtube.com") || video.url?.includes("youtu.be")
                                                                ? `https://www.youtube.com/embed/${getYouTubeId(video.url)}` 
                                                                : video.url?.includes("drive.google.com")
                                                                    ? `https://drive.google.com/file/d/${getDriveId(video.url)}/preview` 
                                                                    : ""}
                                                            allow="autoplay; encrypted-media; fullscreen"
                                                            allowFullScreen
                                                            title={video.title}
                                                            style={{ border: "none", pointerEvents: "none" }}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Download CV Button — always visible below tab content */}
                                <div className="dpc-download-cv-wrap" style={{ background: "#111111", borderRadius: "0px 0px 12px 12px", padding: "20px", borderBottom: "1px solid #2a2a2a" }}>
                                        <button
                                            className="dpc-download-cv-btn"
                                            onClick={() => {
                                                if (p.cvUrl) {
                                                    window.open(p.cvUrl, '_blank');
                                                } else {
                                                    alert('CV not available yet.');
                                                }
                                            }}
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <polyline points="14 2 14 8 20 8" />
                                                <line x1="12" y1="18" x2="12" y2="12" />
                                                <polyline points="9 15 12 18 15 15" />
                                            </svg>
                                            Download Full CV
                                        </button>
                                    </div>
                            </div>

                            {/* RIGHT: Expertise & Skills — always visible */}
                            <div className="dpc-tab-right">
                                <div className="dpc-skills-panel">
                                    <h3 className="dpc-skills-title">Expertise &amp; Skills</h3>
                                    <div className="dpc-skills-box">
                                        <div className="dpc-skills-tags">
                                            {expertiseSkills.map((skill, i) => (
                                                <span key={i} className="dpc-skill-tag">{skill}</span>
                                            ))}
                                        </div>

                                        <div className="dpc-languages-section">
                                            <h4 className="dpc-languages-title">Languages</h4>
                                            <div className="dpc-languages-list">
                                                {languages.map((lang, i) => (
                                                    <span key={i} className="dpc-lang-tag">{lang}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                        )}
                        {/* ── END two-column layout ── */}

                        {/* ══ CAREER ACHIEVEMENTS SECTION ══ */}
                        {showCareerAchievements && (
                            <div className="ca-wrapper">
                                <h2 className="ca-title">Career Achievements</h2>
                                <div className="ca-timeline">
                                    {careerAchievements.map((item, idx) => (
                                        <div key={item.id} className="ca-row">
                                            {/* Left: dot + line */}
                                            <div className="ca-spine">
                                                <div className="ca-dot" />
                                                {idx < careerAchievements.length - 1 && (
                                                    <div className="ca-line" />
                                                )}
                                            </div>

                                            {/* Right: card */}
                                            <div className="ca-card">
                                                <div className="ca-card-header">
                                                    <div className="ca-card-title-row">
                                                        <span className="ca-card-title">{item.name}</span>
                                                        {item.icon === "award" && (
                                                            <svg
                                                                className="ca-award-icon"
                                                                width="18"
                                                                height="18"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="1.8"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            >
                                                                <circle cx="12" cy="8" r="7" />
                                                                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    {item.year && <span className="ca-year-badge">{item.year}</span>}
                                                </div>
                                                <div className="ca-card-org">{item.organization}</div>
                                                {item.description && <div className="ca-card-desc">{item.description}</div>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ══ CHAPTER NETWORK SECTION ══ */}
                        <div className="cn-wrapper">
                            <div className="cn-header">
                                <h2 className="cn-title">Chapter Network</h2>
                                <button className="cn-view-all-btn">
                                    View All Chapters
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                            </div>

                            <div className="cn-grid">
                                {chapters.map((chapter) => (
                                    <div key={chapter.id} className="cn-card">
                                        {/* Card top: icon + badge */}
                                        <div className="cn-card-top">
                                            <div className="cn-icon-wrap">
                                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                                    <circle cx="9" cy="7" r="4" />
                                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                                </svg>
                                            </div>
                                            {chapter.badge && (
                                                <span className="cn-badge">{chapter.badge}</span>
                                            )}
                                            {/* Decorative blob for visual interest */}
                                            <div className="cn-blob" aria-hidden="true" />
                                        </div>

                                        {/* Card body */}
                                        <div className="cn-card-body">
                                            <h3 className="cn-card-name">{chapter.name}</h3>
                                            <span className="cn-card-role">{chapter.role}</span>
                                        </div>

                                        {/* Divider */}
                                        <div className="cn-card-divider" />

                                        {/* Card footer */}
                                        <div className="cn-card-footer">
                                            <span className="cn-member-count">{chapter.members.toLocaleString()} Members</span>
                                            {chapter.isAdmin ? (
                                                <button className="cn-manage-btn">Manage</button>
                                            ) : (
                                                <button className="cn-view-btn">
                                                    View
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <polyline points="9 18 15 12 9 6" />
                                                    </svg>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ══ RECENT COLLABORATION REQUESTS AND ACTIVITY FEED SECTIONS ══ */}
                        <div className="cr-af-container" style={{ display: "flex", gap: "20px", marginTop: "40px" }}>
                            {/* ══ RECENT COLLABORATION REQUESTS SECTION ══ */}
                            <div className="cr-section-wrapper" style={{ flex: 1 }}>
                                {/* Section title */}
                                <h2 className="cr-section-title">
                                    Recent Collaboration Requests
                                </h2>

                                {/* Table container */}
                                <div className="cr-table-container">
                                    {/* Header row */}
                                    <div className="cr-header-row">
                                        {["DOCTOR", "SPECIALTY", "STATUS"].map((header, i) => (
                                            <div
                                                key={header}
                                                className={`cr-header-cell cr-col-${header.toLowerCase()}`}
                                            >
                                                {header}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Data rows */}
                                    {collaborationRequests.map((row, idx) => (
                                        <CollabRow
                                            key={row.id}
                                            row={row}
                                            isLast={idx === collaborationRequests.length - 1}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* ── Activity Feed Section ── */}
                            <div className="af-wrapper" style={{ flex: 1 }}>
                                <h2 className="af-title">Activity Feed</h2>
                                <div className="af-list">
                                    {activityFeed.map((item) => (
                                        <div key={item.id} className="af-card">
                                            {/* Card Header */}
                                            <div className="af-card-header">
                                                <img
                                                    src={item.avatar}
                                                    alt={item.author}
                                                    className="af-avatar"
                                                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face"; }}
                                                />
                                                <div className="af-author-info">
                                                    <span className="af-author-name">{item.author}</span>
                                                </div>
                                                <div className="af-time">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                                    </svg>
                                                    <span>{item.time}</span>
                                                </div>
                                            </div>

                                            {/* Card Body */}
                                            <p className="af-content">{item.content}</p>

                                            {/* Event Card (if any) */}
                                            {item.event && (
                                                <div className="af-event-card">
                                                    <div className="af-event-icon">
                                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eb3a12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                                                        </svg>
                                                    </div>
                                                    <div className="af-event-details">
                                                        <span className="af-event-title">{item.event.title}</span>
                                                        <span className="af-event-location">{item.event.location}</span>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Card Footer */}
                                            <div className="af-card-footer">
                                                <div className="af-actions">
                                                    <button className="af-action-btn">
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" /><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                                                        </svg>
                                                        <span>{item.likes}</span>
                                                    </button>
                                                    <button className="af-action-btn">
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                                        </svg>
                                                        <span>{item.comments}</span>
                                                    </button>
                                                </div>
                                                <button className="af-share-btn">
                                                    <IoMdShare />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ══ PEOPLE ALSO VIEWED SECTION ══ */}
                        <div className="pav-wrapper">
                            <h2 className="pav-title">People Also Viewed</h2>
                            <div className="pav-grid">
                                {[
                                    { name: "Dr. Priya Patel", specialty: "Dermatologist", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face" },
                                    { name: "Dr. James Wilson", specialty: "Vascular Surgeon", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7" },
                                    { name: "Dr. Aisha Khan", specialty: "Endocrinologist", img: "https://images.unsplash.com/photo-1559839734-2b21d8a7c100?w=200&h=200&fit=crop&crop=face" },
                                    { name: "Dr. Robert Chen", specialty: "Orthopedic", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face" },
                                ].map((doc, i) => (
                                    <div key={i} className="pav-card">
                                        <div className="pav-avatar-ring">
                                            <img src={doc.img} alt={doc.name} className="pav-avatar-img" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face"; }} />
                                        </div>
                                        <span className="pav-doc-name">{doc.name}</span>
                                        <span className="pav-doc-specialty">{doc.specialty}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Popup Modal */}
            {showPopup && (
                <div className="usersprofile-popup-overlay" onClick={closePopup}>
                    <div className="usersprofile-popup-content" onClick={(e) => e.stopPropagation()}>
                        <button className="usersprofile-popup-close" onClick={closePopup}>
                            <X size={28} />
                        </button>
                        <div className="usersprofile-popup-body">
                            {getPopupContent()}
                        </div>
                    </div>
                </div>
            )}

            {/* Media Popup */}
            {showMediaPopup && (
                <MediaPopup 
                    items={mediaItems}
                    initialIndex={mediaInitialIndex}
                    onClose={closeMediaPopup}
                    getYouTubeId={getYouTubeId}
                />
            )}
        </div>
    );
}