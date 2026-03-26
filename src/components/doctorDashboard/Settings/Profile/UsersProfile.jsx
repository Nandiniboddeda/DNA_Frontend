import React, { useState, useRef } from 'react';
import './UsersProfile.css';

export default function UsersProfile() {
    const [playIntro, setPlayIntro] = useState(false);
    const [activeTab, setActiveTab] = useState("Overview");
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
    const [isPhotoHovered, setIsPhotoHovered] = useState(false);
    const [isVideoHovered, setIsVideoHovered] = useState(false);
    const iframeRef = useRef(null);
    const sectionRef = useRef(null);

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

                {/* TYPE */}
                <div className="cr-col-type">
                    <span className="cr-type-badge-new">
                        {row.type}
                    </span>
                </div>

                {/* DATE */}
                <div className="cr-date-text cr-col-date">
                    {row.date}
                </div>

                {/* STATUS */}
                <div className={`cr-status-text cr-col-status ${row.status === "Accepted" ? "cr-status-accepted" : "cr-status-pending"}`}>
                    {row.status}
                </div>

                {/* ACTIONS */}
                <div className="cr-actions-cell cr-col-actions">
                    <button className="cr-dots-button">
                        •••
                    </button>
                </div>
            </div>
        );
    }

    // Sample data - replace with actual data
    const p = {
        fullName: "Dr. K.V.N.N Santosh Murthy",
        profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face",
        gallery: [
            { url: "https://images.unsplash.com/photo-1559839734-1b21d8a7c100?w=400&h=300&fit=crop" },
            { url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop" }
        ],
        videos: [
            { url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", title: "Introduction Video" }
        ],
        specialties: ["Limb Salvage", "Wound Surgery", "Reconstruction"],
        hospitalName: "Apollo Hospitals"
    };

    const TABS = ["Overview", "Experience", "Education", "Publications", "Photos", "Videos"];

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

    const collaborationRequests = [
        {
            id: 1,
            doctor: "Dr. Ananya Sharma",
            initials: "A",
            specialty: "Endocrinologist",
            type: "Patient Referral",
            date: "Oct 24, 2023",
            status: "Pending",
        },
        {
            id: 2,
            doctor: "Dr. Rajesh Kumar",
            initials: "R",
            specialty: "Orthopedic Surgeon",
            type: "Joint Consultation",
            date: "Oct 22, 2023",
            status: "Accepted",
        },
        {
            id: 3,
            doctor: "Dr. Emily Chen",
            initials: "E",
            specialty: "Research Scientist",
            type: "Clinical Trial",
            date: "Oct 18, 2023",
            status: "Pending",
        },
    ];

    const activityFeed = [
        {
            id: 1,
            author: "Dr. K.V.N.N Santosh Murthy",
            avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face",
            time: "2 days ago",
            content: "Excited to share our recent success rate using human mesenchymal stem cells for severe diabetic foot ulcers. The healing timeline has been reduced by 40%.",
            likes: 142,
            comments: 28,
            event: null,
        },
        {
            id: 2,
            author: "Dr. K.V.N.N Santosh Murthy",
            avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face",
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
            author: "Dr. K.V.N.N Santosh Murthy",
            avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face",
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
        const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
        return match ? match[1] : '';
    };

    const getDriveId = (url) => {
        const match = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
        return match ? match[1] : '';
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
                        <div className="usersprofile-logo-placeholder">
                            DNA
                        </div>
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
                            <svg className="usersprofile-bell-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                            <span className="usersprofile-notification-dot"></span>
                        </div>

                        {/* Avatar */}
                        <div className="usersprofile-avatar-wrapper">
                            <div className="usersprofile-avatar">
                                <svg className="usersprofile-avatar-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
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
                            Dr. K.V.N.N Santosh Murthy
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
                            International Limb Salvage Advanced Wound Surgeon
                        </p>

                        <span className="usersprofile-divider">•</span>

                        <div className="usersprofile-location">
                            <svg className="usersprofile-location-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>Hyderabad,<br />India</span>
                        </div>

                        {/* Nav */}
                        <div className="usersprofile-nav-links">
                            {['Overview', 'Experience', 'Education', 'Publications'].map((link) => (
                                <button
                                    key={link}
                                    className="usersprofile-nav-link"
                                >
                                    {link}
                                </button>
                            ))}
                        </div>

                        {/* Share */}
                        <div className="usersprofile-share-section">
                            <button className="usersprofile-share-btn">
                                <svg className="usersprofile-share-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a9.001 9.001 0 01-7.432 0m9.032-4.026A9.001 9.001 0 0012 3c-4.474 0-8.268 3.12-9.032 7.326m0 0A9.001 9.001 0 0012 21c4.474 0 8.268-3.12 9.032-7.326" />
                                </svg>
                                Share
                            </button>
                        </div>
                    </div>

                    {/* ══ TOP SECTION ══ */}
                    <div className="dpc-top-section">

                        {/* ── 3-col: photo | video | right panels ── */}
                        <div className="dpc-top-container flex! flex-col! md:flex-row! h-fit! md:h-[55vh]!" style={{ display: "flex", gap: 8, alignItems: "stretch", height: "55vh" }}>

                            {/* PHOTO */}
                            <img
                                className="dpc-photo flex mx-auto! w-full! object-contain! md:object-cover!  rounded-[10px]! md:rounded-0 md:h-full! md:w-[22%]!"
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
                                            src={`https://www.youtube.com/embed/${vid}?mute=1`}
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
                                            <img
                                                src={isYouTube
                                                    ? `https://img.youtube.com/vi/${vid}/maxresdefault.jpg`
                                                    : "https://via.placeholder.com/800x450/000000/ffffff?text=Google+Drive+Video"
                                                }
                                                alt="thumb"
                                                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.55 }}
                                            />
                                        )}
                                        {/* 3-dot menu top-right like IMDb */}
                                        <div className="dpc-three-dots-menu" style={{ position: "absolute", top: 10, right: 10, display: "flex", gap: 2 }}>
                                            {[0, 1, 2].map((i) => <div key={i} style={{ width: 4, height: 4, borderRadius: "50%", background: "#ccc" }} />)}
                                        </div>
                                        {/* Mute icon bottom-left */}
                                        <div className="dpc-mute-icon" style={{ position: "absolute", bottom: 14, left: 14, width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.13)", border: "1px solid rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                                                <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                                            </svg>
                                        </div>
                                        {/* Like / heart bottom-right */}
                                        <div className="dpc-like-heart" style={{ position: "absolute", bottom: 14, right: 14, display: "flex", gap: 14, alignItems: "center" }}>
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
                                }
                            </div>

                            {/* RIGHT PANELS: Videos + Photos stacked vertically */}
                            <div className="dpc-rp-wrap hidden! md:block! h-full! gap-[2%]!" style={{ display: "flex", flexDirection: "column", gap: "2%", width: "20%", flexShrink: 0 }}>


                                {/* Photos */}
                                <div
                                    className="dpc-rpanel dpc-rp h-[49%]!"
                                    onClick={() => {
                                        setActiveTab("Photos")
                                    }
                                    }
                                    style={{ flex: 1, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", border: "1px solid #2a2a2a", padding: 14, transition: "border-color 0.2s, background 0.2s", minHeight: 130, overflow: "hidden", position: "relative", background: isPhotoHovered ? "transparent" : "#111" }}
                                    onMouseEnter={() => setIsPhotoHovered(true)}
                                    onMouseLeave={() => setIsPhotoHovered(false)}>
                                    {p.gallery?.[currentPhotoIndex]
                                        ? <>
                                            <img src={p.gallery[currentPhotoIndex].url} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: isPhotoHovered ? 0.35 : 1 }} />
                                            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: isPhotoHovered ? 1 : 0, transition: "opacity 0.2s" }}>
                                                    <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                                                </svg>
                                                <div style={{ fontSize: 13, fontWeight: 700, color: "#e5e5e5", letterSpacing: 1, opacity: isPhotoHovered ? 1 : 0, transition: "opacity 0.2s" }}>{photoCount} PHOTOS</div>
                                            </div>
                                        </>
                                        : <>
                                            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: isPhotoHovered ? 1 : 0, transition: "opacity 0.2s" }}>
                                                <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                                            </svg>
                                            <div style={{ fontSize: 13, fontWeight: 700, color: "#e5e5e5", letterSpacing: 1, opacity: isPhotoHovered ? 1 : 0, transition: "opacity 0.2s" }}>{photoCount} PHOTOS</div>
                                        </>
                                    }
                                </div>
                                {/* Videos */}
                                <div className="dpc-rpanel dpc-rp h-[49%]" onClick={() => {
                                    setActiveTab("Videos")
                                }}
                                    style={{ flex: 1, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", border: "1px solid #2a2a2a", padding: 14, transition: "border-color 0.2s, background 0.2s", minHeight: 130, overflow: "hidden", position: "relative", background: isVideoHovered ? "transparent" : "#111" }}
                                    onMouseEnter={() => setIsVideoHovered(true)}
                                    onMouseLeave={() => setIsVideoHovered(false)}>
                                    {p.videos?.length > 0 && (
                                        <iframe
                                            width="100%"
                                            height="100%"
                                            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none", borderRadius: 6 }}
                                            src={p.videos[0]?.url?.includes("youtube.com") || p.videos[0]?.url?.includes("youtu.be")
                                                ? `https://www.youtube.com/embed/${getYouTubeId(p.videos[0].url)}?autoplay=1&mute=1`
                                                : p.videos[0]?.url?.includes("drive.google.com")
                                                    ? `https://drive.google.com/file/d/${getDriveId(p.videos[0].url)}/preview`
                                                    : ""}
                                            allow="autoplay; encrypted-media; fullscreen"
                                            allowFullScreen
                                            title={p.videos[0]?.title}
                                        />
                                    )}
                                    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: "relative", zIndex: 2, opacity: isVideoHovered ? 1 : 0, transition: "opacity 0.2s" }}>
                                        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                                    </svg>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: "#e5e5e5", letterSpacing: 1, position: "relative", zIndex: 2, opacity: isVideoHovered ? 1 : 0, transition: "opacity 0.2s" }}>{videoCount} VIDEOS</div>
                                </div>


                            </div>
                        </div>

                        {/* ── Bio and Stats Section ── */}
                        <div className="up-bio-stats-wrapper">
                            <div className="up-bio-stats-container">

                                {/* Bio + Actions */}
                                <div className="up-bio-section">
                                    <p className="up-bio-text">
                                        Dr KVNN Santosh Murthy is a highly qualified General Surgeon and Diabetic Foot
                                        Specialist based in Hyderabad with over 17 years of experience. He specialises in
                                        advanced wound care techniques and amputation-free care, and is a renowned wound
                                        surgeon specialising in burns, trauma, and diabetic foot management using advanced
                                        wound care techniques. His innovative approaches and dedication to patient care have
                                        positioned AWH Clinics as Bharat's leading provider of advanced wound healing
                                        solutions.
                                    </p>

                                    <div className="up-bio-actions">
                                        <button className="up-connect-btn">
                                            <span className="up-connect-plus">+</span>
                                            Connect
                                        </button>
                                        <button className="up-like-btn" aria-label="Like">
                                            👍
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

                        </div>

                        {/* ── Tab Content ── */}
                        <div className="dpc-tab-content" style={{ padding: "20px 0", minHeight: "300px" }}>
                            {activeTab === "Overview" && (
                                <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                    <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Overview</h3>
                                    <p style={{ marginBottom: "12px" }}>
                                        Dr. K.V.N.N Santosh Murthy is a renowned International Limb Salvage and Advanced Wound Surgeon
                                        with extensive experience in complex reconstructive procedures and wound management.
                                    </p>
                                    <p style={{ marginBottom: "12px" }}>
                                        Specialized in treating diabetic foot ulcers, pressure injuries, and complex limb trauma
                                        using advanced surgical techniques and innovative wound care protocols.
                                    </p>
                                    <p>
                                        Committed to providing comprehensive care for patients with challenging wound conditions
                                        and preventing limb loss through evidence-based surgical interventions.
                                    </p>
                                </div>
                            )}

                            {activeTab === "Experience" && (
                                <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                    <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Experience</h3>
                                    <div style={{ marginBottom: "20px" }}>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            Senior Consultant - Limb Salvage & Wound Surgery
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>Apollo Hospitals, Hyderabad</p>
                                        <p style={{ color: "#999", marginBottom: "12px" }}>2018 - Present</p>
                                    </div>
                                    <div style={{ marginBottom: "20px" }}>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            Consultant - Plastic & Reconstructive Surgery
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>Care Hospitals, Hyderabad</p>
                                        <p style={{ color: "#999", marginBottom: "12px" }}>2015 - 2018</p>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            Senior Resident - General Surgery
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>Osmania General Hospital, Hyderabad</p>
                                        <p style={{ color: "#999" }}>2012 - 2015</p>
                                    </div>
                                </div>
                            )}

                            {activeTab === "Education" && (
                                <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                    <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Education</h3>
                                    <div style={{ marginBottom: "20px" }}>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            M.S. - General Surgery
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>Osmania Medical College, Hyderabad</p>
                                        <p style={{ color: "#999", marginBottom: "12px" }}>2010 - 2012</p>
                                    </div>
                                    <div style={{ marginBottom: "20px" }}>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            M.B.B.S.
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>Kakatiya Medical College, Warangal</p>
                                        <p style={{ color: "#999", marginBottom: "12px" }}>2004 - 2010</p>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            Fellowship - Advanced Wound Care
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>International Wound Care Foundation</p>
                                        <p style={{ color: "#999" }}>2017</p>
                                    </div>
                                </div>
                            )}

                            {activeTab === "Publications" && (
                                <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
                                    <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Publications</h3>
                                    <div style={{ marginBottom: "20px" }}>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            Advanced Techniques in Diabetic Foot Ulcer Management
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>Journal of Wound Care, 2022</p>
                                        <p style={{ fontSize: "14px", marginBottom: "12px" }}>
                                            A comprehensive review of modern surgical approaches and evidence-based protocols
                                            for managing complex diabetic foot ulcers.
                                        </p>
                                    </div>
                                    <div style={{ marginBottom: "20px" }}>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            Limb Salvage Outcomes in Critical Limb Ischemia
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>Vascular Surgery Journal, 2021</p>
                                        <p style={{ fontSize: "14px", marginBottom: "12px" }}>
                                            Analysis of surgical interventions and long-term outcomes in patients undergoing
                                            limb salvage procedures for critical limb ischemia.
                                        </p>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px", color: "#e5e5e5" }}>
                                            Novel Approaches to Pressure Injury Management
                                        </h4>
                                        <p style={{ color: "#999", marginBottom: "4px" }}>International Journal of Dermatology, 2020</p>
                                        <p style={{ fontSize: "14px" }}>
                                            Innovative surgical techniques and multidisciplinary approaches for managing
                                            complex pressure injuries in hospitalized patients.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activeTab === "Photos" && (
                                <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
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
                            )}

                            {activeTab === "Videos" && (
                                <div style={{ color: "#d1d5db", lineHeight: 1.6 }}>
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
                            )}
                        </div>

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

                        {/* ══ RECENT COLLABORATION REQUESTS SECTION ══ */}
                        <div className="cr-section-wrapper">
                            {/* Section title */}
                            <h2 className="cr-section-title">
                                Recent Collaboration Requests
                            </h2>

                            {/* Table container */}
                            <div className="cr-table-container">
                                {/* Header row */}
                                <div className="cr-header-row">
                                    {["DOCTOR", "SPECIALTY", "TYPE", "DATE", "STATUS", "ACTIONS"].map((header, i) => (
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
                        <div className="af-wrapper">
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
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                                                </svg>
                                                Share
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {/* ══ PEOPLE ALSO VIEWED SECTION ══ */}
                            <div className="pav-wrapper">
                                <h2 className="pav-title">People Also Viewed</h2>
                                <div className="pav-grid">
                                    {[
                                        { name: "Dr. Priya Patel", specialty: "Dermatologist", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face" },
                                        { name: "Dr. James Wilson", specialty: "Vascular Surgeon", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face" },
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
            </div>
        </div>
    );
}