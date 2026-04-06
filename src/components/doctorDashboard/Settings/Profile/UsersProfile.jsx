import React, { useState, useRef, useEffect } from 'react';

import './UsersProfile.css';

import DNALogo from '../../Common/DNALogo';

import { MediaPopup } from './MediaPopup';

import ProfileIcon from '../../Common/ProfileIcon';

import { User, X, ChevronDown, ChevronUp, Video, Image, Users, Briefcase, GraduationCap, Award, MapPin, Mail, Phone, Calendar, ArrowLeft, ThumbsUp, Share2, Linkedin, Twitter, Globe, CheckCircle, Edit, Lock, Star, HelpCircle } from 'lucide-react';

import { useAuth } from '../../../../context/AuthContext';

import { IoMdShare } from 'react-icons/io';

import { BiLike } from 'react-icons/bi';

import { FaRegBell } from "react-icons/fa";

import { LiaEdit } from "react-icons/lia";

import { useNavigate } from 'react-router-dom';

import { useGetAllPendingRequests } from '../../../../api/hooks';



export default function UsersProfile({ profileData, fromShareView, fromNetwork }) {



    const { user, logout, authUser, homePageData } = useAuth();

    const currentUser = user || authUser;

    const navigate = useNavigate();



    console.log("career achivment", profileData);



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

    const [mediaType, setMediaType] = useState('');

    const iframeRef = useRef(null);

    const sectionRef = useRef(null);

    const [isLiked, setIsLiked] = useState(false);

    const [isBioExpanded, setIsBioExpanded] = useState(false);

    const [showTabs, setShowTabs] = useState(false);

    const [showCareerAchievements, setShowCareerAchievements] = useState(false);

    const [isMuted, setIsMuted] = useState(true);

    const [showMediaDropdown, setShowMediaDropdown] = useState(false);

    const [showTabBar, setShowTabBar] = useState(false);



    const toggleMute = () => {

        const newMutedState = !isMuted;

        setIsMuted(newMutedState);

        if (iframeRef.current) {

            try {

                const iframe = iframeRef.current;

                const iframeWindow = iframe.contentWindow;

                const message = newMutedState

                    ? '{"event":"command","func":"mute","args":""}'

                    : '{"event":"command","func":"unMute","args":""}';

                iframeWindow.postMessage(message, '*');

            } catch (error) {

                console.log('Cannot control iframe directly');

            }

        }

    };



    // ── Row Component ──────────────────────────────────────────────────────────

    function CollabRow({ row, isLast }) {

        const [hovered, setHovered] = React.useState(false);

        return (

            <div

                className={`cr-data-row ${hovered ? 'cr-hover' : ''}`}

                onMouseEnter={() => setHovered(true)}

                onMouseLeave={() => setHovered(false)}

            >

                <div className="cr-doctor-cell cr-col-doctor">

                    <div className="cr-avatar-new">{row.initials}</div>

                    <span className="cr-doctor-name">{row.doctor}</span>

                </div>

                <div className="cr-specialty-text cr-col-specialty">{row.specialty}</div>

                <div className={`cr-status-text cr-col-status ${row.status === "Accepted" ? "cr-status-accepted" : "cr-status-pending"}`}>

                    {row.status}

                </div>

            </div>

        );

    }



    const p = profileData || {

        fullName: "Dr. K.V.N.N Santosh Murthy",

        profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face",

        gallery: [],

        videos: [

            { url: "https://youtu.be/0cI25nBNy2s?si=Dl8fcgYEvLLAUbMK", title: "Introduction Video" }

        ],

        specialties: ["Limb Salvage", "Wound Surgery", "Reconstruction"],

        hospitalName: "Apollo Hospitals",

        designation: "International Limb Salvage Advanced Wound Surgeon",

        location: "Hyderabad, India"

    };



    const TABS = ["Biography", "Achievements", "Awards", "FAQ"];



    const stats = [

        { label: "Total Connections", value: homePageData?.data?.usersCount || "0", delta: "+12%" },

        { label: "Successful Referrals", value: "0", delta: null },

        { label: "Active Chapters", value: "0", delta: null },

        { label: "Publications", value: "0", delta: null },

    ];



    const chapters = [

        { id: 1, name: "Hyderabad Core Network", role: "Chapter President", members: 124, badge: "Admin", isAdmin: true },

        { id: 2, name: "South India Surgeons Alliance", role: "Senior Member", members: 850, badge: null, isAdmin: false },

        { id: 3, name: "Global Wound Care Innovators", role: "Contributor", members: 3200, badge: null, isAdmin: false },

    ];



    const careerAchievements = p?.achievements || [

        { id: 1, title: "National Healthcare Excellence Award", icon: "award", organization: "Indian Medical Association", description: "Recognized for pioneering amputation-free care techniques in South India.", year: "2023" },

        { id: 2, title: "Chief Medical Officer", icon: null, organization: "AWH Clinics", description: "Appointed as Chairman and leading provider of advanced wound healing solutions.", year: "2021" },

        { id: 3, title: "International Fellowship", icon: null, organization: "Global Wound Care Society", description: "Completed advanced fellowship in limb salvage procedures.", year: "2018" },

        { id: 4, title: "MS General Surgery", icon: null, organization: "Osmania Medical College", description: "Graduated with honors, specializing in trauma and emergency surgery.", year: "2010" },

    ];



    const { data: pendingData, isLoading: isPendingLoading } = useGetAllPendingRequests();

    const [receivedRequests, setReceivedRequests] = useState([]);



    useEffect(() => {

        const userId = JSON.parse(localStorage.getItem("user"))?._id;

        const received = [];

        

        console.log("Pending Data:", pendingData);

        console.log("User ID:", userId);

        

        pendingData?.data?.forEach(data => {

            const idsArr = data._id.split("_._")

            console.log("Split IDs:", idsArr);

            if (String(idsArr[1]) === String(userId)) {

                received.push(data);

            }

        })

        

        console.log("Received Requests:", received);

        setReceivedRequests(received);

    }, [pendingData])



    const collaborationRequests = receivedRequests.map((request, index) => ({

        id: request._id,

        doctor: request?.senderFullName || 'Unknown Doctor',

        initials: request?.senderFullName ? request.senderFullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'UD',

        specialty: request?.senderDesignation || 'Not specified',

        status: "Pending"

    }));



    const expertiseSkills = [
        "Advanced Wound Care Management", "Diabetic Foot Surgery", "Burns & Trauma Wound Reconstruction", 
        "Limb Salvage Procedures", "Chronic Non-Healing Wound Treatment", "Hyperbaric Oxygen Therapy (HBOT)", 
        "Regenerative Medicine (Stem Cells, PRP)", "Fish Skin Graft Therapy", "Negative Pressure Wound Therapy", 
        "Laser Therapy in Burns & Ulcers", "Podiatric Surgery & Foot Ulcer Management", "Laparoscopic & Endoscopic Surgical Techniques"
    ];

    const languages = [
        "English (Native)", "Telugu (Native)", "Hindi (Fluent)", "Tamil (Working Proficiency)"
    ];



    const activityFeed = [

        { id: 1, author: "Successful Limb Salvage Surgery for Diabetic Foot Patient", avatar: "https://media.licdn.com/dms/image/v2/D5603AQFp49knJrl_Kg/profile-displayphoto-scale_200_200/B56Zp9F1AsJQAc-/0/1763035273423?e=2147483647&v=beta&t=XGGezQBfuXwdxu1whgEJXfoivEWhi2_AqpqfDjCl3BE", time: "2 days ago", content: "procedure using regenerative wound therapy, helping a patient avoid amputation.", likes: 142, comments: 28, event: null },

        { id: 2, author: "Diabetic Foot Awareness & Prevention Session for Patients", avatar: "https://media.licdn.com/dms/image/v2/D5603AQFp49knJrl_Kg/profile-displayphoto-scale_200_200/B56Zp9F1AsJQAc-/0/1763035273423?e=2147483647&v=beta&t=XGGezQBfuXwdxu1whgEJXfoivEWhi2_AqpqfDjCl3BE", time: "1 week ago", content: "Conducted an awareness session on diabetic foot prevention for patients and caregivers in Hyderabad.", likes: 356, comments: 45, event: { title: "Webinar on Awareness & Prevention Session", location: "Hyderabad" } },

        { id: 3, author: "Introduction of Advanced Fish Skin Graft Therapy at AWH Clinics", avatar: "https://media.licdn.com/dms/image/v2/D5603AQFp49knJrl_Kg/profile-displayphoto-scale_200_200/B56Zp9F1AsJQAc-/0/1763035273423?e=2147483647&v=beta&t=XGGezQBfuXwdxu1whgEJXfoivEWhi2_AqpqfDjCl3BE", time: "2 weeks ago", content: "Introduced advanced fish skin graft therapy for faster wound healing at AWH Clinics.", likes: 89, comments: 12, event: null },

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



    const TimelineItem = ({ top, sub, meta, last }) => (

        <div style={{ display: "flex", gap: 14, marginBottom: last ? 0 : 20, justifyContent: "space-between", alignItems: "flex-start" }}>

            <div style={{ display: "flex", gap: 14, flex: 1 }}>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 5 }}>

                    <div style={{ width: 10, height: 10, borderRadius: "50%", border: "2px solid #f51818ff", background: "transparent", flexShrink: 0 }} />

                    {!last && <div style={{ flex: 1, width: 1, background: "#333", marginTop: 4 }} />}

                </div>

                <div style={{ paddingBottom: last ? 0 : 4 }}>

                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>{top}</div>

                    <div style={{ color: "gray", fontSize: 15, marginTop: 2 }}>{sub}</div>

                </div>

            </div>

            <div style={{ backgroundColor: "rgba(166, 22, 22, 0.2)", color: "#dc2626", padding: "4px 12px", borderRadius: "20px", fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" }}>

                {meta}

            </div>

        </div>

    );



    const handleShare = () => {

        // Get the profile ID from profileData or current user

        const profileId = profileData?._id || profileData?.id || currentUser?._id || currentUser?.id;

        const baseUrl = window.location.origin;

        const shareUrl = profileId ? `${baseUrl}/app/viewProfile/${profileId}` : window.location.href;

        const shareText = `Check out ${p.fullName}'s profile - ${p.designation || 'Medical Professional'}`;

        if (navigator.share) {

            navigator.share({ title: `${p.fullName}'s Profile`, text: shareText, url: shareUrl }).catch(err => console.log('Error sharing:', err));

        } else {

            navigator.clipboard.writeText(`${shareText} ${shareUrl}`).then(() => { alert('Profile link copied to clipboard!'); }).catch(err => console.log('Error copying to clipboard:', err));

        }

    };



    const handleEditProfile = () => { navigate("/edit-profile"); };

    const handleLikeToggle = () => { setIsLiked(!isLiked); };

    const handleNavClick = (link) => { setPopupContent(link); setShowPopup(true); };

    const closePopup = () => { setShowPopup(false); setPopupContent(""); };



    const handleMediaPopup = (type) => {

        let items = [];

        if (type === 'Photos') {

            items = (p.gallery || []).map((photo, index) => ({ id: `photo-${index}`, url: photo.url, type: 'image', caption: `Photo ${index + 1}` }));

        } else if (type === 'Videos') {

            items = (p.videos || []).map((video, index) => ({ id: `video-${index}`, url: video.url, type: 'video', caption: video.title || `Video ${index + 1}` }));

        }

        setMediaItems(items);

        setMediaInitialIndex(0);

        setMediaType(type);

        setShowMediaPopup(true);

    };



    const closeMediaPopup = () => { setShowMediaPopup(false); setMediaItems([]); setMediaInitialIndex(0); setMediaType(''); };



    const getPopupContent = () => {

        switch (popupContent) {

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

                    <div style={{ padding: "16px", border: "2px solid #666", borderRadius: "12px", backgroundColor: "rgba(166, 22, 22, 0.08)" }}>

                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Experience</h3>

                        {p.workExperience?.length

                            ? p.workExperience.map((e, i) => (<TimelineItem key={e.id} top={e.role} sub={e.hospital} meta={`${e.duration?.from} — ${e.duration?.to}`} last={i === p.workExperience.length - 1} />))

                            : <p style={{ color: "#666", fontSize: 13 }}>No experience listed.</p>}

                    </div>

                );

            case 'Education':

                return (

                    <div style={{ padding: "16px", border: "2px solid #666", borderRadius: "12px", backgroundColor: "rgba(166, 22, 22, 0.08)" }}>

                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Education</h3>

                        {p.education?.length

                            ? p.education.map((e, i) => (<TimelineItem key={e.id} top={e.degree} sub={e.university} meta={e.year} last={i === p.education.length - 1} />))

                            : <p style={{ color: "#666", fontSize: 13 }}>No education listed.</p>}

                    </div>

                );

            case 'Video':

                return (

                    <div>

                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "#fff" }}>Video Gallery</h3>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>

                            {p.introVideo && (

                                <div key="intro-video" style={{ position: "relative", borderRadius: "8px", overflow: "hidden", background: "#1a1a1a" }}>

                                    <iframe 

                                        width="100%" 

                                        height="200"

                                        src={p.introVideo?.includes("youtube.com") || p.introVideo?.includes("youtu.be") ? `https://www.youtube.com/embed/${getYouTubeId(p.introVideo)}?rel=0&showinfo=0&controls=1&modestbranding=1` : p.introVideo?.includes("drive.google.com") ? `https://drive.google.com/file/d/${getDriveId(p.introVideo)}/preview` : p.introVideo}

                                        allow="encrypted-media; fullscreen" 

                                        allowFullScreen 

                                        title="Introduction Video" 

                                        style={{ border: "none", display: "block" }} 

                                    />

                                    <div style={{ padding: "12px", background: "#111", borderTop: "1px solid #333" }}>

                                        <p style={{ margin: 0, color: "#ccc", fontSize: "14px", fontWeight: 500, lineHeight: 1.4 }}>Introduction Video</p>

                                    </div>

                                </div>

                            )}

                            {p.videos && p.videos.length > 0 ? (

                                p.videos.map((video, index) => (

                                    <div key={`video-${index}`} style={{ position: "relative", borderRadius: "8px", overflow: "hidden", background: "#1a1a1a" }}>

                                        <iframe 

                                            width="100%" 

                                            height="200"

                                            src={video.url?.includes("youtube.com") || video.url?.includes("youtu.be") ? `https://www.youtube.com/embed/${getYouTubeId(video.url)}?rel=0&showinfo=0&controls=1&modestbranding=1` : video.url?.includes("drive.google.com") ? `https://drive.google.com/file/d/${getDriveId(video.url)}/preview` : ""}

                                            allow="encrypted-media; fullscreen" 

                                            allowFullScreen 

                                            title={video.title} 

                                            style={{ border: "none", display: "block" }} 

                                        />

                                        <div style={{ padding: "12px", background: "#111", borderTop: "1px solid #333" }}>

                                            <p style={{ margin: 0, color: "#ccc", fontSize: "14px", fontWeight: 500, lineHeight: 1.4 }}>{video.title || `Video ${index + 1}`}</p>

                                        </div>

                                    </div>

                                ))

                            ) : !p.introVideo && (

                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', color: '#666', textAlign: 'center', gridColumn: '1 / -1' }}>

                                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>

                                        <polygon points="23 7 16 12 23 17 23 7" />

                                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />

                                    </svg>

                                    <p style={{ fontSize: '16px', margin: 0 }}>No videos available</p>

                                </div>

                            )}

                        </div>

                    </div>

                );

            case 'Photo':

                return (

                    <div style={{ padding: "20px", height: "100%", overflow: "auto" }}>

                        <h3 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "20px", color: "#fff" }}>Photo Gallery</h3>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px", maxHeight: "calc(100% - 60px)", overflow: "auto" }}>

                            {p.gallery && p.gallery.length > 0 ? (

                                p.gallery.map((photo, index) => (

                                    <div 

                                        key={index} 

                                        style={{ position: "relative", borderRadius: "8px", overflow: "hidden", background: "#1a1a1a", cursor: "pointer", transition: "transform 0.2s ease" }}

                                        onClick={() => {

                                            const items = (p.gallery || []).map((ph, i) => ({ id: `photo-${i}`, url: ph.url, type: 'image', caption: `Photo ${i + 1}` }));

                                            setMediaItems(items); 

                                            setMediaInitialIndex(index); 

                                            setShowMediaPopup(true);

                                            setShowPopup(false);

                                        }}

                                    >

                                        <img src={photo.url} alt={`Gallery photo ${index + 1}`} style={{ width: "100%", height: "180px", objectFit: "cover", display: "block", transition: "transform 0.2s ease" }} />

                                    </div>

                                ))

                            ) : (

                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', color: '#666', textAlign: 'center' }}>

                                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>

                                        <rect x="3" y="3" width="18" height="18" rx="2" />

                                        <circle cx="8.5" cy="8.5" r="1.5" />

                                        <polyline points="21 15 16 10 5 21" />

                                    </svg>

                                    <p style={{ fontSize: '16px', margin: 0 }}>No photos available</p>

                                </div>

                            )}

                        </div>

                    </div>

                );

            default:

                return null;

        }

    };



    const vid = getYouTubeId(p.introVideo || p.videos[0]?.url || '');

    const driveId = getDriveId(p.introVideo || p.videos[0]?.url || '');

    const isYouTube = !!vid;



    const renderIframe = () => {

        if (vid && isYouTube) {

            return (

                <iframe

                    ref={iframeRef}

                    width="100%"

                    height="100%"

                    src={`https://www.youtube.com/embed/${vid}?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=${vid}&rel=0&modestbranding=1&showinfo=0&controls=1&iv_load_policy=3&disablekb=0&fs=0&cc_load_policy=0&enablejsapi=1`}

                    allow="autoplay; encrypted-media"

                    allowFullScreen

                    className="dpc-yt-iframe"

                />

            );

        }

        if (driveId) {

            return (

                <iframe

                    width="100%"

                    height="100%"

                    src={`https://drive.google.com/file/d/${driveId}/preview?autoplay=1`}

                    allow="autoplay"

                    allowFullScreen

                    title="Intro"

                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}

                />

            );

        }

        return null;

    };



    return (

        <div className="up-root">

            {/* ── NAVBAR ── */}

            {fromShareView ? (

                <nav className="up-nav">

                    <div className="up-nav-inner">

                        <div className="up-nav-logo">

                            <DNALogo size={99} />

                        </div>

                        <div className="up-nav-search-wrap">

                            <div className="up-nav-search-icon">

                                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />

                                </svg>

                            </div>

                            <input type="text" placeholder="Search doctors..." className="up-nav-search-input" />

                        </div>

                        <div className="up-nav-actions">

                            <div className="up-nav-bell">

                                <FaRegBell size={20} />

                            </div>

                            <div className="up-nav-avatar">

                                {(p?.profileImage || p?.profilepic) ? (

                                    <img src={p?.profileImage || p?.profilepic} alt="Profile" className="up-nav-avatar-img" />

                                ) : (

                                    <div className="up-nav-avatar-placeholder">

                                        <User size={18} color="#d1d5db" />

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                </nav>

            ) : null}



            {/* ── HERO ── */}

            <div className="up-hero">

                <div className="up-hero-inner">



                    {/* Name Row */}

                    <div className="up-name-row">

                        <h1 className="up-name">{p.fullName}</h1>

                        <button className="up-verified-btn">

                            <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24" style={{ color: "#dc2626" }}>

                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />

                            </svg>

                        </button>

                        {/* Mobile action buttons */}

                        <div className="up-mobile-actions">

                            {!fromShareView && !fromNetwork && currentUser && profileData && (

                                (currentUser._id === profileData._id || currentUser.id === profileData.id || currentUser.email === profileData.email) && (

                                    <button className="up-icon-btn" onClick={handleEditProfile}>

                                        <LiaEdit size={18} />

                                    </button>

                                )

                            )}

                            <button className="up-icon-btn" onClick={handleShare}>

                                <IoMdShare size={16} />

                            </button>

                        </div>

                    </div>



                    {/* Info Row */}

                    <div className="up-info-row">

                        <div className="up-info-left">

                            <p className="up-designation">

                                {p.designation || p.specialties?.join(', ') || 'International Limb Salvage Advanced Wound Surgeon'}

                            </p>

                            <div className="up-location">

                                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: "#9ca3af", flexShrink: 0 }}>

                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />

                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />

                                </svg>

                                <span>{p.location || 'Hyderabad, India'}</span>

                            </div>

                        </div>

                        <div className="up-info-right">

                            <div className="up-nav-links">

                                {['Experience', 'Education'].map((link) => (
                                    <button key={link} className="up-nav-link-btn" onClick={() => handleNavClick(link)}>{link}</button>

                                ))}

                                <div className="up-media-dropdown" style={{ position: 'relative', display: 'inline-block' }}>

                                    <button 

                                        className="up-nav-link-btn" 

                                        onClick={() => setShowMediaDropdown(!showMediaDropdown)}

                                        style={{ display: 'flex', alignItems: 'center', gap: '6px' }}

                                    >

                                        <span>Media</span>

                                        {showMediaDropdown ? (

                                            <ChevronUp size={16} style={{ flexShrink: 0 }} />

                                        ) : (

                                            <ChevronDown size={16} style={{ flexShrink: 0 }} />

                                        )}

                                    </button>

                                    {showMediaDropdown && (

                                        <div className="up-media-dropdown-menu" style={{

                                            position: 'absolute',

                                            top: '100%',

                                            left: '0',

                                            background: '#1a1a1a',

                                            border: '1px solid #333',

                                            borderRadius: '8px',

                                            minWidth: '150px',

                                            zIndex: 1000,

                                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'

                                        }}>

                                            <button 

                                                className="up-media-dropdown-item"

                                                onClick={() => { handleNavClick('Video'); setShowMediaDropdown(false); }}

                                                style={{ width: '100%', padding: '8px 12px', border: 'none', background: 'transparent', textAlign: 'left', color: '#ccc', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}

                                            >

                                                <Video size={16} />

                                                Videos

                                            </button>

                                            <button 

                                                className="up-media-dropdown-item"

                                                onClick={() => { handleNavClick('Photo'); setShowMediaDropdown(false); }}

                                                style={{ width: '100%', padding: '8px 12px', border: 'none', background: 'transparent', textAlign: 'left', color: '#ccc', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}

                                            >

                                                <Image size={16} />

                                                Photos

                                            </button>

                                        </div>

                                    )}

                                </div>

                            </div>

                            {!fromShareView && !fromNetwork && currentUser && profileData && (

                                (currentUser._id === profileData._id || currentUser.id === profileData.id || currentUser.email === profileData.email) && (

                                    <button className="up-icon-btn up-desktop-only" onClick={handleEditProfile}>

                                        <LiaEdit size={18} />

                                    </button>

                                )

                            )}

                            <button className="up-icon-btn up-desktop-only" onClick={handleShare}>

                                <IoMdShare size={16} />

                            </button>

                        </div>

                    </div>



                    {/* ── MEDIA SECTION: Photo | Video | Panels ── */}

                    <div className="up-media-grid">



                        {/* Profile Photo */}

                        <img

                            className="up-profile-photo"

                            src={p.profileImage}

                            alt={p.fullName}

                            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face"; }}

                        />



                        {/* Video */}

                        <div className="up-video-wrap">

                            {(vid || driveId) ? (

                                <>

                                    {renderIframe()}

                                    <button

                                        className="up-mute-btn"

                                        onClick={(e) => { e.stopPropagation(); toggleMute(); }}

                                        title={isMuted ? "Unmute" : "Mute"}

                                    >

                                        {isMuted ? (

                                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

                                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" />

                                            </svg>

                                        ) : (

                                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

                                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />

                                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" />

                                            </svg>

                                        )}

                                    </button>

                                </>

                            ) : (

                                <div className="up-no-video-message">

                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">

                                        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />

                                    </svg>

                                    <p>No intro video available</p>

                                </div>

                            )}

                        </div>



                        {/* Right Panels: Photos + Videos */}

                        <div className="up-side-panels">

                            <div

                                className="up-side-panel"

                                onClick={() => handleNavClick('Photo')}

                                onMouseEnter={() => setIsPhotoHovered(true)}

                                onMouseLeave={() => setIsPhotoHovered(false)}

                                style={{ background: isPhotoHovered ? "#1a1a1a" : "#111" }}

                            >

                                <Image size={34} color="#ccc" />

                                <span className="up-side-panel-label">{photoCount} PHOTOS</span>

                            </div>

                            <div

                                className="up-side-panel"

                                onClick={() => handleMediaPopup('Videos')}

                                onMouseEnter={() => setIsVideoHovered(true)}

                                onMouseLeave={() => setIsVideoHovered(false)}

                                style={{ background: isVideoHovered ? "#1a1a1a" : "#111" }}

                            >

                                <Video size={34} color="#ccc" />

                                <span className="up-side-panel-label">{videoCount} VIDEOS</span>

                            </div>

                        </div>

                    </div>



                    {/* ── BIO + STATS ── */}

                    <div className="up-bio-stats-section">

                        <div className="up-bio-block">

                            <div className="up-bio-text-wrap">

                                <p className={`up-bio-text ${!isBioExpanded ? 'up-bio-collapsed' : ''}`}>

                                    {p.bio || `Dr ${p.fullName} is a highly qualified medical professional based in ${p.location?.split(',')[0] || 'Hyderabad'} with extensive experience in ${p.specialties?.join(', ') || 'advanced medical care'}. ${p.hospitalName ? `Currently practicing at ${p.hospitalName}.` : ''} Committed to providing comprehensive care for patients and utilizing advanced medical techniques and innovative approaches for optimal patient outcomes.`}

                                </p>

                                <button className="up-read-more" onClick={() => setIsBioExpanded(!isBioExpanded)}>

                                    {isBioExpanded ? 'Read Less' : 'Read More'}

                                </button>

                            </div>

                            <div className="up-bio-cta">

                                {fromShareView && (

                                    <>

                                        <button className="up-connect-btn">

                                            <span style={{ fontSize: 18, fontWeight: 300, lineHeight: 1 }}>+</span> Connect

                                        </button>

                                        <button

                                            className={`up-like-btn ${isLiked ? 'up-like-btn--active' : ''}`}

                                            aria-label="Like"

                                            onClick={handleLikeToggle}

                                        >

                                            <BiLike />

                                        </button>

                                    </>

                                )}

                            </div>

                        </div>



                        {/* Stats */}

                        <div className="up-stats-grid">

                            {stats.map((stat) => (

                                <div className="up-stat-card" key={stat.label}>

                                    <div className="up-stat-label">{stat.label}</div>

                                    <div className="up-stat-value-row">

                                        <span className="up-stat-number">{stat.value}</span>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>



                    {/* ══════════════════════════════════════════════════════════

                        PERSONAL INFORMATION — ACCORDION HEADER

                    ══════════════════════════════════════════════════════════ */}

                    <div className="up-view-details-container">

                        <h2 className="up-section-title">Personal Information</h2>

                        <button 

                            className="up-accordion-toggle-btn"

                            onClick={() => setShowTabBar(!showTabBar)}

                            aria-expanded={showTabBar}

                            aria-label={showTabBar ? "Collapse personal information" : "Expand personal information"}

                        >

                            <span className="up-accordion-toggle-icon">{showTabBar ? "−" : "+"}</span>

                            <span className="up-accordion-toggle-label">{showTabBar ? "Hide" : "Show"}</span>

                        </button>

                    </div>



                    {/* ══════════════════════════════════════════════════════════

                        ACCORDION BODY — TABS + CAREER ACHIEVEMENTS

                        (shown / hidden together via showTabBar state)

                    ══════════════════════════════════════════════════════════ */}

                    <div className={`up-accordion-body ${showTabBar ? 'up-accordion-body--open' : ''}`}>

                    <div className="up-accordion-inner">

                        {/* ── TAB BAR ── */}

                        <div ref={sectionRef} className="up-tab-bar">

                            <div className="up-tab-list">

                                {TABS.map((t) => (

                                    <button

                                        key={t}

                                        className={`up-tab-btn ${activeTab === t ? 'up-tab-btn--active' : ''}`}

                                        onClick={() => setActiveTab(t)}

                                    >

                                        {t}

                                    </button>

                                ))}

                            </div>

                        </div>



                        {/* ── TAB CONTENT ── */}

                        <div className="up-tab-content-layout">

                            {/* Left: Tab content */}

                            <div className="up-tab-left">

                                <div className="up-tab-panel">

                                    {activeTab === "Biography" && (

                                        <div>

                                            <h3 className="up-panel-title">Biography</h3>

                                            <div className="up-about-card">

                                                <p className="up-about-text">

                                                    {p.bio || `Dr. ${p.fullName} is a visionary in field of advanced wound care, dedicated to pioneering techniques that prevent amputations and restore quality of life for patients with severe traumas and diabetic complications. With a foundation built on rigorous training at Osmania Medical College and international fellowships, he has consistently pushed the boundaries of standard surgical practices.`}

                                                </p>

                                                {p.bio2 && <p className="up-about-text" style={{ marginTop: 14 }}>{p.bio2}</p>}

                                                {!p.bio && (

                                                    <p className="up-about-text" style={{ marginTop: 14 }}>

                                                        His current focus lies in the application of human mesenchymal stem cells and Hyperbaric Oxygen Therapy (HBOT), leading clinical trials that have shown unprecedented healing rates in chronic ulcers. Beyond the operating room, Dr. Murthy is a passionate educator, regularly speaking at global symposiums and training the next generation of limb salvage specialists through the DNA network.

                                                    </p>

                                                )}

                                            </div>

                                        </div>

                                    )}

                                    {activeTab === "Achievements" && (

                                        <div>

                                            <h3 className="up-panel-title">Achievements</h3>

                                            <div className="up-achievements-grid">

                                                {p.achievements?.length > 0 ? (
                                                    p.achievements.map((achievement, i) => (
                                                        <div key={i} className="up-achievement-card" style={{ marginBottom: '1rem', background: 'black', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-achievement-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Award size={18} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    {achievement.name || "Achievement Title"}
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    {achievement.organization || "Issuing Organization"}
                                                                </p>
                                                                <span className="up-achievement-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    {achievement.year || "2024"}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div style={{ textAlign: 'left', padding: '20px', color: '#c8c8c8' }}>
                                                        <div className="up-achievement-card" style={{ marginBottom: '1rem', background: 'black', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-achievement-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Award size={18} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    National Healthcare Excellence Award
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Indian Medical Association – 2023
                                                                </p>
                                                                <span className="up-achievement-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Recognized for pioneering amputation-free care techniques in South India.
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="up-achievement-card" style={{ marginBottom: '1rem', background: 'black', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-achievement-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Award size={18} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    Chief Medical Officer
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    AWH Clinics – 2021
                                                                </p>
                                                                <span className="up-achievement-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Appointed as Chairman and leading provider of advanced wound healing solutions.
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="up-achievement-card" style={{ marginBottom: '1rem', background: 'black', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-achievement-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Award size={18} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    International Fellowship
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Global Wound Care Society – 2018
                                                                </p>
                                                                <span className="up-achievement-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Completed advanced fellowship in limb salvage procedures.
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="up-achievement-card" style={{ marginBottom: '1rem', background: 'black', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-achievement-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Award size={18} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    MS General Surgery
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Osmania Medical College – 2010
                                                                </p>
                                                                <span className="up-achievement-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Graduated with honors, specializing in trauma and emergency surgery.
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                            </div>

                                        </div>

                                    )}

                                    {activeTab === "Awards" && (

                                        <div>

                                            <h3 className="up-panel-title">Awards</h3>

                                            <div className="up-awards-grid">

                                                {p.awards?.length > 0 ? (
                                                    p.awards.map((award, i) => (
                                                        <div key={i} className="up-award-card" style={{ marginBottom: '1rem', background: 'black', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-award-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Star size={20} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    {award.name || "Award Title"}
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    {award.organization || "Awarding Organization"}
                                                                </p>
                                                                <span className="up-award-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    {award.year || "2024"}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div style={{ textAlign: 'left', padding: '20px', color: '#c8c8c8' }}>
                                                        <div className="up-award-card" style={{ marginBottom: '1rem', background: 'black', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-award-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Star size={20} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    International Icon Award in Podiatry
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Bangkok – 2019
                                                                </p>
                                                                <span className="up-award-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Recognized for outstanding contributions in diabetic foot management and podiatric surgical innovations.
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="up-award-card" style={{ marginBottom: '1rem', background: 'black', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-award-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Star size={20} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    Top Podiatric Surgeon – Telangana
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Indian Icon Awards – Bangalore
                                                                </p>
                                                                <span className="up-award-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Honored for excellence in diabetic foot surgery and advanced wound care treatments.
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="up-award-card" style={{ marginBottom: '1rem', background: '#000', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1.5rem' }}>
                                                            <div className="up-award-content">
                                                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '400' }}>
                                                                    <Star size={20} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                                                                    UNICEF Council International Award
                                                                </h4>
                                                                <p style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    2021
                                                                </p>
                                                                <span className="up-award-year" style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontWeight: '300' }}>
                                                                    <span style={{ color: '#FFFFFF', flexShrink: 0, marginTop: '2px' }}>•</span>
                                                                    Awarded for contributions toward improving podiatric care and diabetic foot awareness in rural regions of Telangana.
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                            </div>

                                        </div>

                                    )}

                                    {activeTab === "FAQ" && (

                                        <div>

                                            <h3 className="up-panel-title">Frequently Asked Questions</h3>

                                            <div className="up-faq-list">

                                                {p.faqs?.length > 0 ? (
                                                    p.faqs.map((faq, i) => (
                                                        <div key={i} className="up-faq-item">
                                                            <div className="up-faq-question">
                                                                <h4>{faq.question || "Question " + (i + 1)}</h4>
                                                            </div>
                                                            <div className="up-faq-answer">
                                                                <p>{faq.answer || "Answer to the question..."}</p>
                                                            </div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div style={{ textAlign: 'left', padding: '20px', color: '#c8c8c8' }}>
                                                        <div className="up-faq-item" style={{ marginBottom: '1rem' }}>
                                                            <div className="up-faq-question">
                                                                <h4>1. What conditions does Dr. Santosh Murthy specialize in treating?</h4>
                                                            </div>
                                                            <div className="up-faq-answer">
                                                                <p>Dr. Murthy specializes in diabetic foot ulcers, chronic non-healing wounds, burns injuries, trauma wounds, and limb-salvage procedures.</p>
                                                            </div>
                                                        </div>
                                                        <div className="up-faq-item" style={{ marginBottom: '1rem' }}>
                                                            <div className="up-faq-question">
                                                                <h4>2. What is advanced wound care?</h4>
                                                            </div>
                                                            <div className="up-faq-answer">
                                                                <p>Advanced wound care involves modern treatments such as regenerative medicine, specialized dressings, Hyperbaric Oxygen Therapy (HBOT), stem cell therapy, and biologic grafts to accelerate healing and prevent complications like amputations.</p>
                                                            </div>
                                                        </div>
                                                        <div className="up-faq-item" style={{ marginBottom: '1rem' }}>
                                                            <div className="up-faq-question">
                                                                <h4>3. Can diabetic foot ulcers be treated without amputation?</h4>
                                                            </div>
                                                            <div className="up-faq-answer">
                                                                <p>Yes. With early diagnosis and advanced wound care treatments, many diabetic foot ulcers can be treated successfully without amputation. Dr. Murthy focuses on limb-salvage techniques to preserve the patient's mobility and quality of life.</p>
                                                            </div>
                                                        </div>
                                                        <div className="up-faq-item" style={{ marginBottom: '1rem' }}>
                                                            <div className="up-faq-question">
                                                                <h4>4. What innovative treatments are used at AWH Clinics?</h4>
                                                            </div>
                                                            <div className="up-faq-answer">
                                                                <p>The clinic uses therapies such as fish skin grafts, regenerative stem cell therapy, PRP therapy, Hyperbaric Oxygen Therapy (HBOT), advanced laser treatments, and negative pressure wound therapy.</p>
                                                            </div>
                                                        </div>
                                                        <div className="up-faq-item" style={{ marginBottom: '1rem' }}>
                                                            <div className="up-faq-question">
                                                                <h4>5. When should a patient consult a diabetic foot specialist?</h4>
                                                            </div>
                                                            <div className="up-faq-answer">
                                                                <p>Patients with diabetes should consult a specialist if they notice foot ulcers, wounds that do not heal within two weeks, numbness, swelling, infections, or skin discoloration.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                            </div>

                                        </div>

                                    )}

                                </div>

                                {/* Download CV */}

                                <div className="up-cv-wrap">

                                    <button className="up-cv-btn" onClick={() => { if (p.cvUrl) { window.open(p.cvUrl, '_blank'); } else { alert('CV not available yet.'); } }}>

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



                            {/* Right: Skills */}

                            <div className="up-tab-right">

                                <div className="up-skills-panel">

                                    <h3 className="up-skills-title">Expertise &amp; Skills</h3>

                                    <div className="up-skills-box">

                                        <div style={{ padding: '20px', textAlign: 'left', color: '#9ca3af', fontSize: '14px', fontStyle: 'italic' }}>

• Advanced Wound Care Management<br/>
• Diabetic Foot Surgery<br/>
• Burns & Trauma Wound Reconstruction<br/>
• Laser Therapy in Burns & Ulcers<br/>
• Podiatric Surgery & Foot Ulcer Management<br/>
• Laparoscopic & Endoscopic Surgical Techniques
                                        </div>

                                    </div>

                                    <div className="up-lang-section">

                                        <h4 className="up-lang-title">Languages</h4>

                                        <div style={{ padding: '20px', textAlign: 'center', color: '#9ca3af', fontSize: '14px', fontStyle: 'italic' }}>

                                            • English
• Telugu
• Hindi<br/>
• Tamil (working proficiency)

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>



                        {/* ── CAREER ACHIEVEMENTS (inside accordion) ── */}

                        {/* <div className="up-ca-wrapper">

                            <h2 className="up-section-title">Career Achievements</h2>

                            <div className="up-ca-timeline">

                                {careerAchievements.map((item, idx) => (

                                    <div key={item.id} className="up-ca-row">

                                        <div className="up-ca-spine">

                                            <div className="up-ca-dot" />

                                            {idx < careerAchievements.length - 1 && <div className="up-ca-line" />}

                                        </div>

                                        <div className="up-ca-card">

                                            <div className="up-ca-header">

                                                <div className="up-ca-title-row">

                                                    <span className="up-ca-title">{item.title}</span>

                                                    {item.icon === "award" && (

                                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#888", flexShrink: 0 }}>

                                                            <circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />

                                                        </svg>

                                                    )}

                                                </div>

                                                {item.year && <span className="up-ca-year">{item.year}</span>}

                                            </div>

                                            <div className="up-ca-org">{item.organization}</div>

                                            {item.description && <div className="up-ca-desc">{item.description}</div>}

                                        </div>

                                    </div>

                                ))}

                            </div>

                        </div> */}



                    </div>

                    </div>

                    {/* ── END ACCORDION BODY ── */}



                    {/* ── CHAPTER NETWORK ── */}

                    <div className="up-cn-wrapper">

                        <div className="up-cn-header">

                            <h2 className="up-section-title">Chapter Network</h2>

                        </div>

                         {/* Original Chapter Network content - commented out temporarily */}

                        

                        <button className="up-cn-view-all">

                            View All Chapters

                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

                                <polyline points="9 18 15 12 9 6" />

                            </svg>

                        </button>

                        <div className="up-cn-grid">

                            {chapters.map((chapter) => (

                                <div key={chapter.id} className="up-cn-card">

                                    <div className="up-cn-card-top">

                                        <div className="up-cn-icon">

                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">

                                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />

                                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />

                                            </svg>

                                        </div>

                                        {chapter.badge && <span className="up-cn-badge">{chapter.badge}</span>}

                                        <div className="up-cn-blob" aria-hidden="true" />

                                    </div>

                                    <div className="up-cn-body">

                                        <h3 className="up-cn-name">{chapter.name}</h3>

                                        <span className="up-cn-role">{chapter.role}</span>

                                    </div>

                                    <div className="up-cn-divider" />

                                    <div className="up-cn-footer">

                                        <span className="up-cn-count">{chapter.members.toLocaleString()} Members</span>

                                        {chapter.isAdmin ? (

                                            <button className="up-cn-manage">Manage</button>

                                        ) : (

                                            <button className="up-cn-view">

                                                View <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>

                                            </button>

                                        )}

                                    </div>

                                </div>

                            ))}

                        </div>

                       

{/* 

                        <div className="up-coming-soon-container">

                            <div className="up-coming-soon-icon">

                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#eb3a12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">

                                    <circle cx="12" cy="12" r="10" />

                                    <polyline points="12 6 12 12 16 14" />

                                </svg>

                            </div>

                            <h3 className="up-coming-soon-title">Coming Soon</h3>

                            <p className="up-coming-soon-text">We're working on bringing you an enhanced Chapter Network experience. Stay tuned for updates!</p>

                        </div> */}

                    </div>



                    {/* ── COLLAB REQUESTS + ACTIVITY FEED ── */}

                    <div className="up-bottom-grid">

                        {/* Collaboration Requests */}

                        <div className="up-cr-wrapper">

                            <h2 className="up-section-title" style={{ marginBottom: 24 }}>Recent Collaboration Requests</h2>

                            <div className="up-cr-table">

                                <div className="up-cr-header">

                                    {["DOCTOR", "SPECIALTY", "STATUS"].map((h) => (

                                        <div key={h} className={`up-cr-hcell up-cr-col-${h.toLowerCase()}`}>{h}</div>

                                    ))}

                                </div>

                                {isPendingLoading ? (

                                    <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>

                                        Loading collaboration requests...

                                    </div>

                                ) : collaborationRequests.length === 0 ? (

                                    <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>

                                        No collaboration requests found

                                    </div>

                                ) : (

                                    collaborationRequests.map((row, idx) => (

                                        <CollabRow key={row.id} row={row} isLast={idx === collaborationRequests.length - 1} />

                                    ))

                                )}

                            </div>

                        </div>



                        {/* Activity Feed */}

                        <div className="up-af-wrapper">

                            <h2 className="up-section-title" style={{ marginBottom: 20 }}>Activity Feed</h2>

                              <div className="up-af-list">

                                {activityFeed.map((item) => (

                                    <div key={item.id} className="up-af-card">

                                <div className="up-af-header">

                                            <img src={item.avatar} alt={item.author} className="up-af-avatar"

                                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop&crop=face"; }} />

                                        <div className="up-af-author-info">

                                            <span className="up-af-author">{item.author}</span>

                                        </div>

                                        <div className="up-af-time">

                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

                                                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />

                                            </svg>

                                            <span>{item.time}</span>

                                            </div>

                                        </div>

                                        <p className="up-af-content">{item.content}</p>

                                        {item.event && (

                                            <div className="up-af-event">

                                                <div className="up-af-event-icon">

                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#eb3a12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

                                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />

                                                    </svg>

                                                </div>

                                                <div className="up-af-event-details">

                                                    <span className="up-af-event-title">{item.event.title}</span>

                                                    <span className="up-af-event-loc">{item.event.location}</span>

                                                </div>

                                            </div>

                                        )}

                                        <div className="up-af-footer">

                                            <div className="up-af-actions">

                                                <button className="up-af-action-btn">

                                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

                                                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" /><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />

                                                    </svg>

                                                    <span>{item.likes}</span>

                                                </button>

                                                <button className="up-af-action-btn">

                                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

                                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />

                                                    </svg>

                                                    <span>{item.comments}</span>

                                                </button>

                                            </div>

                                            <button className="up-af-share-btn"><IoMdShare /></button>

                                        </div>

                                    </div>

                                ))}

                            </div>

                            {/* <div className="up-coming-soon-container">

                                <div className="up-coming-soon-icon">

                                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#eb3a12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">

                                        <circle cx="12" cy="12" r="10" />

                                        <polyline points="12 6 12 12 16 14" />

                                    </svg>

                                </div>

                                <h3 className="up-coming-soon-title">Coming Soon</h3>

                                <p className="up-coming-soon-text">We're working on bringing you an enhanced Activity Feed experience. Stay tuned for updates!</p>

                            </div> */}

                        </div>

                    </div>



                    {/* ── PEOPLE ALSO VIEWED ── */}

                    <div className="up-pav-wrapper">

                        <h2 className="up-section-title" style={{ marginBottom: 24 }}>People Also Viewed</h2>

                          <div className="up-pav-grid">

                            {[

                                { name: "Dr. Priya Patel", specialty: "Dermatologist", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face" },

                                { name: "Dr. James Wilson", specialty: "Vascular Surgeon", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7" },

                                { name: "Dr. Aisha Khan", specialty: "Endocrinologist", img: "https://images.unsplash.com/photo-1559839734-2b21d8a7c100?w=200&h=200&fit=crop&crop=face" },

                                { name: "Dr. Robert Chen", specialty: "Orthopedic", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face" },

                            ].map((doc, i) => (

                                <div key={i} className="up-pav-card">

                                    <div className="up-pav-avatar-ring">

                                        <img src={doc.img} alt={doc.name} className="up-pav-avatar"

                                            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face"; }} />

                                    </div>

                                    <span className="up-pav-name">{doc.name}</span>

                                    <span className="up-pav-specialty">{doc.specialty}</span>

                                </div>

                            ))}

                        </div>

                        {/* <div className="up-coming-soon-container">

                            <div className="up-coming-soon-icon">

                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#eb3a12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">

                                    <circle cx="12" cy="12" r="10" />

                                    <polyline points="12 6 12 12 16 14" />

                                </svg>

                            </div>

                            <h3 className="up-coming-soon-title">Coming Soon</h3>

                            <p className="up-coming-soon-text">We're working on bringing you an enhanced People Also Viewed experience. Stay tuned for updates!</p>

                        </div> */}

                    </div>



                </div>

            </div>



            {/* ── POPUP MODAL ── */}

            {showPopup && (

                <div className="up-modal-overlay" onClick={closePopup}>

                    <div className="up-modal-box" onClick={(e) => e.stopPropagation()}>

                        <button className="up-modal-close" onClick={closePopup}><X size={24} /></button>

                        <div className="up-modal-body">{getPopupContent()}</div>

                    </div>

                </div>

            )}



            {/* ── MEDIA POPUP ── */}

            {showMediaPopup && (

                <MediaPopup

                    items={mediaItems}

                    initialIndex={mediaInitialIndex}

                    onClose={closeMediaPopup}

                    getYouTubeId={getYouTubeId}

                    mediaType={mediaType}

                />

            )}

        </div>

    );

}