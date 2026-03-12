
import MiniProfileDrawer from "../../../../reusableComponents/MiniDrawer"
import "./NewProfile.css"
import { User, Upload, Plus, X, Award, BookOpen, Briefcase, Camera, Video, FileText, MapPin, Mail, Phone, Calendar, GraduationCap, Star, Trash2, Edit, Eye, ArrowLeft, User2Icon, ChevronLeft, ChevronRight, Maximize2, Edit2, Share2, Image, Lock, PhoneCall } from 'lucide-react';
import { BiImages, BiLike } from "react-icons/bi";
import { BiSolidVideos } from "react-icons/bi";
import { useRef, useState, useEffect } from "react";
import { DoctorHeader } from "../../DoctorHeader";
import { scrollToSection } from "../../../../helpers/scrollToSection";
import { useGetUserprofile, useLikeViewProfile } from "../../../../api/hooks";
import { LoaderIcon } from "../../../icons/Loader";
import { FaTrophy } from "react-icons/fa";
import { MdEmail, MdHourglassEmpty, MdPhone } from "react-icons/md";

import { RiBookShelfLine } from "react-icons/ri";
import useWindowSize from "../../../../helpers/windowSize";
import YouTube from "react-youtube";
import { DesktopVideoCarousel } from "./DesktopVideoCaro";
import { MediaPopup } from "./MediaPopup";
import "./MediaPopup.css";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Modal, Backdrop } from '@mui/material';
import { FaCopyright } from "react-icons/fa6";

import ProfilePhotoCropper from './ProfilePhotoCropper';import { AchievementTimeline } from "./TrophyTimeline";




function ProfileView({className="",bottomSections}){

    const[isYoutubeLoading,setIsYoutubeLoading]=useState(true)
    const[currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const[isCarouselAutoPlay, setIsCarouselAutoPlay] = useState(true);
    const[isFullscreen, setIsFullscreen] = useState(false);
    const videoCarouselRef = useRef(null);
    const [showPopUp , setShowPopUp] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState("");
    const [isLiked, setIsLiked] = useState(false);
    const [popupItems, setPopupItems] = useState([]);
    const [popupIndex, setPopupIndex] = useState(0);
    const [showMediaPopup, setShowMediaPopup] = useState(false);
    // const [profilePhoto, setProfilePhoto] = useState(false);
    // const [profileImage, setProfileImage] = useState(null);

    
    const { state } = useLocation();
    const navigate=useNavigate();


    const storedUser = JSON.parse(localStorage.getItem("user"));
    const fromNetwork = state?.fromNetwork || false
    const {userId:sharedUser}=useParams()
    const userId = sharedUser ?? state?.userId ?? storedUser?._id;

  const connectionStatus = state?.connectionStatus || null; // "accepted", "pending", or null
  const isConnected = connectionStatus === 'accepted';
  const { mutate: likeViewProfile, isLoading: isLikePending } = useLikeViewProfile(userId);
    const windowSize=useWindowSize()

    const scrollContainerRef = useRef(null);
    const handlePopUp = () => {
      console.log("onclick call function")
      setShowPopUp(true)
    }
    const handleClosePopup = () => {
      setShowPopUp(false);
    };
    const handleLikeClick = (userId) => {
    setSelectedUserId(userId);
    setIsLiked(!isLiked);
    likeViewProfile({ userId }, {
      onSuccess: () => {
        setSelectedUserId("")
      },
      onError: () => {
        setSelectedUserId("")
        setIsLiked(!isLiked);
      }
    })
  }
      const { data, isLoading } = useGetUserprofile(userId);
      const authUser = data?.data;

    const profileSections = [
        { id: 'personal-info', label: 'Personal Information', icon: User,path:"#hero" },
        // { id: 'professional-info', label: 'Professional Information', icon: User2Icon ,path:"#professional" },
        { id: 'work-experience', label: 'Work Experience', icon: Briefcase ,path:"#work-experience" },
        { id: 'education', label: 'Education Details', icon: GraduationCap,path:"#education"  },
        { id: 'achievements', label: 'Achievements & Awards', icon: Award ,path:"#achievements" },
        { id: 'media-upload', label: 'Media', icon: Video ,path:"#media" },
        { id: 'gallery', label: 'Gallery', icon: Image ,path:"#gallery" }
        ];

    const bottomSectionForOthers=[
       { id: 'like', label: 'Like', icon: BiLike ,path:"",onClick: ()=> handleLikeClick(userId) },
        { id: 'share', label: 'Share', icon: Share2,path:"",onClick:handleShare}
    ]

    const bottomSectionForSelf=[
        { id: 'edit-profile', label: 'Edit Profile', icon: Edit2,path:"",onClick:()=>navigate("/edit-profile")},
        // { id: 'professional-info', label: 'Professional Information', icon: User2Icon ,path:"#professional" },
        { id: 'share', label: 'Share', icon: Share2,path:"",onClick:handleShare },
    ]

    //  const bottomSections = [
    //     { id: 'edit-profile', label: 'Edit Profile', icon: Edit2,path:"/edit-profile" },
    //     // { id: 'professional-info', label: 'Professional Information', icon: User2Icon ,path:"#professional" },
    //     { id: 'like', label: 'Like', icon: BiLike ,path:"" },
    //     { id: 'share', label: 'Share', icon: Share2,path:""  },
    //       ];

const profileData = {
    _id:authUser?._id,
    profileImage: authUser?.profilepic || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    fullName: authUser?.fullName || 'Name',
    designation: authUser?.designation || 'Doctor',
    // hospitalName: authUser?.profile?.experience?.[0]?.hospital || 'Hospital Name',
    email: authUser?.email || 'email@example.com',
    phone: authUser?.phoneNo || '+1 (555) 123-4567',
    bio: authUser?.bio || 'Doctor biography will be displayed here.',
    hospitalName: authUser?.hospitalName || '',
    introVideo: authUser?.profile?.introVideo || 'https://www.youtube.com/watch?v=9XFXPFjNZEc&pp=ygUIaGk5IDIwMjI%3D',
    totalExperience: authUser?.profile?.yearsOfExperience || 0,
    workExperience: authUser?.profile?.experience ? authUser.profile.experience.map(exp => ({
      id: exp._id || new Date().now(),
      hospital: exp.hospital || '',
      duration: { from: exp.from || '', to: exp.to || '' },
      role: authUser?.designation || 'Doctor'
    })) : [],
    //- Education: map over the array properly
    education: authUser?.profile?.education?.length
      ? authUser.profile.education.map((edu, index) => ({
        id: edu._id || index,
        degree: edu.degree || '',
        university: edu.university || '',
        year: edu.year || ''
      }))
      : [],

    // Achievements: map over the array properly
    achievements: authUser?.profile?.achievements?.length
      ? authUser.profile.achievements.map((ach, index) => ({
        id: ach._id || index,
        name: ach.achievementsName || '',
        organization: ach.issuingOrganization || '',
        image: ach.achievementsImages || ''
      }))
      : [],
    videos: authUser?.profile?.mediaUpload
      ? authUser.profile.mediaUpload
        .filter(item => item.type === "video")
        .map(video => ({
          id: video._id,
          title: "Video Content",
          url: video.url
        }))
      : [],

    files: [], // Files are not stored in backend
    gallery: authUser?.profile?.mediaUpload
      ? authUser.profile.mediaUpload
        .filter(item => item.type === "image")
        .map(img => ({
          id: img._id,
          url: img.url,
          caption: "Gallery Image"
        }))
      : [],
    // Enhanced profile data with defaults
    stats: {
      patientsTreated: 0,
      surgeriesPerformed: 0,
      researchPapers: 0,
      awardsWon: authUser?.profile?.achievements ? 1 : 0,
      yearsActive: authUser?.profile?.yearsOfExperience || 0,
      satisfactionRate: 0
    },
    socialLinks: {
      linkedin: '',
      twitter: '',
      website: ''
    },
    availability: {
      monday: '9:00 AM - 5:00 PM',
      tuesday: '9:00 AM - 5:00 PM',
      wednesday: '9:00 AM - 3:00 PM',
      thursday: '9:00 AM - 5:00 PM',
      friday: '9:00 AM - 2:00 PM',
      saturday: 'Closed',
      sunday: 'Closed'
    },
    specialties: [authUser?.designation || 'General Practice'],
    languages: ['English'],
    certifications: [],
    publications: [],
    testimonials: []
  };

  // Auto-scroll carousel effect
  useEffect(() => {
    if (!isCarouselAutoPlay || profileData?.videos?.length <= 1 || isFullscreen) return;
    
    const interval = setInterval(() => {
      setCurrentVideoIndex((prevIndex) => 
        (prevIndex + 1) % profileData.videos.length
      );
    }, 5000); // Change video every 5 seconds
    
    return () => clearInterval(interval);
  }, [isCarouselAutoPlay, profileData?.videos?.length, isFullscreen]);

  // Carousel navigation functions
  const handlePrevVideo = () => {
    setCurrentVideoIndex((prevIndex) => 
      prevIndex === 0 ? profileData.videos.length - 1 : prevIndex - 1
    );
    setIsCarouselAutoPlay(false);
  };

  const handleNextVideo = () => {
    setCurrentVideoIndex((prevIndex) => 
      (prevIndex + 1) % profileData.videos.length
    );
    setIsCarouselAutoPlay(false);
  };

  const handleFullscreen = () => {
    if (videoCarouselRef.current) {
      if (!document.fullscreenElement) {
        videoCarouselRef.current.requestFullscreen().catch(err => {
          console.error(`Error attempting to enable fullscreen: ${err.message}`);
        });
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

        if (isLoading) {
            return (
              <div className="view-profile-container">
                <div className="loader-container">
                  <div className="profile-loader">
                    <LoaderIcon />
                    <p>Loading profile data...</p>
                  </div>
                </div>
              </div>
            );
          }

  const youtubeOpts = {
  width: "100%",
  height: "100%",
  playerVars: {
    autoplay: 0,
    controls: 1,
    rel: 0,              // prevent unrelated suggested videos
    modestbranding: 1,   // hide YouTube logo
    showinfo: 0,
    iv_load_policy: 3,
    fs: 1
  }
};

    const getYouTubeId = (url = '') => {
  const m = url.match(/(?:youtu\.be\/|v\/|embed\/|watch\?v=|&v=)([^#&?]{11})/);
  return m ? m[1] : null;
};
  
const onReady=()=>{
    setIsYoutubeLoading(false)
    console.log("in onReadyyyyy")
}
    console.log("in onyyy",isYoutubeLoading)

async function handleShare() {
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Check out this profile',
        url: `https://dev.dna.mba/app/viewProfile/${profileData._id}`, // Shares current URL
      });
    } catch (error) {
      console.log('Error sharing', error);
    }
  } else {
    // Fallback: Copy to clipboard
    navigator.clipboard.writeText(`https://dev.dna.mba/app/viewProfile/${profileData._id}`);
    alert('Link copied to clipboard!');
  }
};

console.log({bottomSections})

// Build unified item list for videos (type = 'video')
const videoPopupItems = (profileData?.videos || []).map(v => ({
  id:   v.id,
  url:  v.url,
  type: "video",
}));

// Build unified item list for gallery (type = 'image')
const galleryPopupItems = (profileData?.gallery || []).map(img => ({
  id:      img.id,
  url:     img.url,
  type:    "image",
  caption: img.caption,
}));

const openPopup = (items, index) => {
  setPopupItems(items);
  setPopupIndex(index);
  setShowMediaPopup(true);
};
console.log({state})

    return(
    <div className={`profile-main-container ${className} ${state?.className}`} ref={scrollContainerRef}>
        <Helmet>
          <title>{profileData.fullName}'s Profile</title>
          <meta property="og:title" content={profileData.fullName} />
          <meta property="og:image" content={profileData.profileImage} />
        </Helmet>
            {windowSize.width<786&&!sharedUser&&
              <div className="fixed bottom-[12vh] right-[10px] flex items-center justify-end gap-1 w-full z-[99999]">
                {fromNetwork?
                <button 
                  onClick={handlePopUp}
                  className={`w-[10vw] py-1! ${isLiked ? 'bg-gradient-to-r from-red-500 to-black text-white' : 'bg-linear-to-r from-[#ff0000]! to-black text-white!'}`}>
                    <BiLike />
                </button>:
                <Link to="/edit-profile">
                  <button className="w-[10vw] bg-linear-to-r from-[#ff0000]! to-black text-white! py-1!"><Edit2 /></button>
                </Link>}
                <button 
                onClick={handleShare}
                className="w-[10vw] bg-linear-to-r from-[#ff0000]! to-black text-white! py-1!"><Share2 /></button>
              </div>
            }
            {windowSize.width>786&&
            <MiniProfileDrawer 
            sections={profileSections} 
            bottomSections={Array.isArray(bottomSections)?bottomSections: fromNetwork?bottomSectionForOthers:bottomSectionForSelf} 
            scrollContainerRef={scrollContainerRef}
            isSharedUser={!!sharedUser}
            isLiked={isLiked}
            />
            }
          <div className="profile-background"></div>
            <section id="personal-info" className="profile-hero sub-container">
                <div className="profile-img">
                    <img src={profileData.profileImage}></img>
                </div>
                <div className="profile-intro h-full">
                    {isYoutubeLoading&&<div className="flex justify-center items-center h-full"><LoaderIcon /></div>}
                    {!isYoutubeLoading&&<YouTube videoId={getYouTubeId(profileData?.introVideo)} opts={youtubeOpts} onReady={onReady} className="youtube-container h-full" />}
                </div>
                {windowSize.width>786&&<div className="profile-more sub-container">
                    <div 
                      className="more cursor-pointer"
                      onClick={()=>scrollToSection("gallery",scrollContainerRef)}
                    >
                        <BiImages />
                        <p>{profileData.gallery.length} Photos</p>
                    </div>
                    <div 
                      className="more cursor-pointer"
                      onClick={()=>scrollToSection("media-upload",scrollContainerRef)}
                    >
                        <BiSolidVideos />
                        <p>{profileData.videos.length} Videos</p>
                    </div>
                </div>}
            </section>
            <section className=" w-full flex -mt-[20px]! justify-between! -mb-7!">
                
                    <div className="profile-details w-[30%] text-nowrap text-center">
                        <p className="new-profile-name">Dr {profileData?.fullName}</p>
                        <p className=" text-taupe-500">{profileData?.designation}</p>
                    </div>
                    <div className="w-[65%] md:w-[70%] md:flex-row md:text-center pl-4! py-2! flex-col gap-3 border rounded-bl-md border-t-0 border-r-0 text-md md:text-lg" >
                        {/* <h3 className="text-[17px]! mb-2!">Contact Details</h3> */}
                        <div className=" gap-3 text-sm md:flex md:justify-around">
                            <a href={`mailto:${profileData?.email}?body="Hi ${profileData?.fullName} I Got your contact from DNA\n"`}><div className="flex gap-2 items-center">
                              <MdEmail className="md:h-7 md:w-7" />
                              <p className="w-[90%] text-ellipsis! overflow-hidden!">{profileData?.email}</p>
                            </div>
                            </a>
                            <div className="flex gap-2 items-center">
                              <MdPhone className="md:h-7 md:w-7" />
                              <p className="w-[90%] text-ellipsis! overflow-hidden!">{profileData?.phone}</p>
                            </div>
                        </div>
                        
                    </div>
                    
            </section>
            <section   className="profile-about sub-container" >
                <div className="profile-bio w-full justify-center text-justify">
                    <div className="profile-sub-headings">
                        <h3>About</h3>
                    </div>
                    <p>{profileData.bio}</p>
                </div>
                
            </section>

          <div className="work-and-education md:flex  md:gap-[5%]">
              <section id="work-experience"  className="w-full md:w-[45%]! sub-container">
                  <div  className="profile-sub-headings">
                      <h3>Experience</h3>
                  </div>
                  {
                      profileData?.workExperience?.length>0?(
                        <div className="flex-col relative">
                            <div className="absolute left-[24px] top-0 h-full w-[2px] bg-gray-300 -z-50"></div>
                        {profileData?.workExperience?.map((data,index)=>(

                        <div className="experience-timeline flex gap-7 justify-start! mt-5! ">
                            <div 
                            className={`outer-circle h-12! w-12! rounded-full flex items-center justify-center
                            ${index%2===0?"bg-red-600":"bg-black"} shrink-0`}
                            >
                              <div className=" inner-circle h-[70%] w-[70%] rounded-full bg-white">
                              </div>
                            </div>
                            <div className="flex-col h-fit w-fit! grow">
                              <p className=" border-b-2 border-gray-300 w-full">
                                {data.duration.from} - {data.duration.to}
                              </p>
                              <div className="block! mt-2!">
                                      <h4>{data?.hospital}</h4>
                                      <p className="">{data?.role}</p>
                              </div>
                            </div>
                          </div>
                      ))}
                      </div>) : <div className="no-data-found w-full flex justify-center items-center">
                          <div className="no-data-icon w-full flex! justify-center! items-center text-center">
                              <MdHourglassEmpty  size={64} className=""/>
                          </div>
                          <h2>No Experince</h2>
                      </div>
                  }
                  {/* <p>{profileData}</p> */}
              </section>
              <section id="education" className="w-full mt-5! md:mt-0! md:w-[49%] sub-container">
                  <div className="profile-sub-headings">
                      <h3>Education</h3>
                  </div>
                  {
                    profileData?.education?.length>0?( 
                  <div className="flex-col relative"> 
                    <div className="absolute left-[24px] top-0 h-full w-[2px] bg-gray-300 -z-50"></div>
 
                      {profileData?.education?.map((data,index) => (
                      <div className="experience-timeline flex gap-7 justify-start! mt-5!">
                            <div 
                            className={`outer-circle h-12! w-12! rounded-full flex items-center justify-center
                            ${index%2===0?"bg-red-600":"bg-black"} shrink-0`}
                            >
                              <div className=" inner-circle h-[70%] w-[70%] rounded-full bg-white">
                              </div>
                            </div>
                            <div className="flex-col h-fit w-fit! grow">
                              <p className=" border-b-2 border-gray-300 w-full">
                                {data.year}
                              </p>
                              <div className="block! mt-2!">
                                      <h4>{data?.university}</h4>
                                      <p className="">{data?.degree}</p>
                              </div>
                            </div>
                          </div>
                    ))}
                    </div>) : <div className="no-data-found">
                          <div className="no-data-icon">
                              <MdHourglassEmpty  size={64} />
                          </div>
                          <h2>No Data Found</h2>
                      </div>
                  }
                  {/* <p>{profileData}</p> */}
              </section>
          </div>
            <section id="achievements"  className="profile-achievements w-full! sub-container">
                <div className="profile-sub-headings">
                    <h3>Achievements</h3>
                </div>
                {
                   profileData?.achievements?.length>0?
                      <AchievementTimeline achievementsData={profileData?.achievements} />
                   : <div className="no-data-found">
                        <div className="no-data-icon">
                            <MdHourglassEmpty  size={64} />
                        </div>
                        <h2>No Data Found</h2>
                    </div>
                }
                {/* <p>{profileData}</p> */}
            </section>
            <section id="media-upload"  className="">
                 <div className="profile-sub-headings">
                    <h3>Videos</h3>
                </div>
                <div className="videos-container">
                    {/* Desktop View - Original Layout */}
                    {windowSize.width > 768 && (   
                        profileData?.videos?.length>0?
                        <DesktopVideoCarousel videos={profileData?.videos || []} getYouTubeId={getYouTubeId} onReady={onReady} onVideoClick={(index) => openPopup(videoPopupItems, index)} />
                       :<div className="no-data-found">
                        <div className="no-data-icon">
                          <MdHourglassEmpty  size={64} />
                        </div>
                        <h2>No Videos Found</h2>
                      </div>
            
                )}
                {windowSize.width <= 768 && (
                  <div className="profile-carousel-container">
                    {
                    profileData?.videos?.length>0?(
                      <div className="carousel-wrapper" ref={videoCarouselRef}>
                        <div
                          className="carousel-main"
                          style={{ cursor: "pointer", position: "relative" }}
                          onClick={() => openPopup(videoPopupItems, currentVideoIndex)}
                        >
                          <YouTube 
                          videoId={getYouTubeId(profileData.videos[currentVideoIndex]?.url)} 
                          opts={{
                            width:"100%",
                            height:"100%",
                            playerVars: {
                            autoplay: 0,
                            controls: 0,  // Disable controls to prevent direct interaction
                            rel: 0,              // prevent unrelated suggested videos
                            modestbranding: 1,   // hide YouTube logo
                            showinfo: 0,
                            iv_load_policy: 3,
                            fs: 0  // Disable fullscreen
                          }
                          }} 
                          onReady={onReady} 
                          className="carousel-video"
                        />
                        
                        {/* Overlay to capture clicks and prevent YouTube interaction on mobile */}
                        <div 
                          className="video-overlay"
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            zIndex: 10,
                            cursor: 'pointer'
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            openPopup(videoPopupItems, currentVideoIndex);
                          }}
                        />
                          
                          {/* Previous Button */}
                          {profileData.videos.length > 1 && (
                            <button 
                              className="carousel-btn carousel-btn-prev"
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePrevVideo();
                              }}
                              onMouseEnter={() => setIsCarouselAutoPlay(false)}
                              onMouseLeave={() => setIsCarouselAutoPlay(true)}
                              title="Previous video"
                            >
                              <ChevronLeft size={32} />
                            </button>
                          )}

                          {/* Next Button */}
                          {profileData.videos.length > 1 && (
                            <button 
                              className="carousel-btn carousel-btn-next"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleNextVideo();
                              }}
                              onMouseEnter={() => setIsCarouselAutoPlay(false)}
                              onMouseLeave={() => setIsCarouselAutoPlay(true)}
                              title="Next video"
                            >
                              <ChevronRight size={32} />
                            </button>
                          )}

                          {/* Fullscreen Button */}
                          <button 
                            className="carousel-btn carousel-btn-fullscreen"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleFullscreen();
                            }}
                            onMouseEnter={() => setIsCarouselAutoPlay(false)}
                            onMouseLeave={() => setIsCarouselAutoPlay(true)}
                            title="Fullscreen"
                          >
                            <Maximize2 size={24} />
                          </button>
                        </div>

                        {/* Carousel Indicators/Dots */}
                        {profileData.videos.length > 1 && (
                          <div className="carousel-indicators">
                            {profileData.videos.map((_, index) => (
                              <div
                                key={index}
                                className={`indicator-dot ${index === currentVideoIndex ? 'active' : ''}`}
                                onClick={() => {
                                  setCurrentVideoIndex(index);
                                  setIsCarouselAutoPlay(false);
                                }}
                              />
                            ))}
                          </div>
                        )}

                        {/* Video Counter */}
                        <div className="carousel-counter">
                          {currentVideoIndex + 1} / {profileData.videos.length}
                        </div>
                      </div>
                    ):(
                      <div className="no-data-found">
                        <div className="no-data-icon">
                          <MdHourglassEmpty  size={64} />
                        </div>
                        <h2>No Data Found</h2>
                      </div>
                    )}
                  </div>
                )}
            </div>
                
            </section>
            <section id="gallery" className="profile-gallery sub-container">
                 <div className="profile-sub-headings">
                    <h3>Gallery</h3>
                </div>
                {/* Desktop View - Grid Layout */}
                {windowSize.width > 768 && (
                    <div className="container img-grid">
                        {
                            profileData?.gallery?.length>0?(profileData.gallery.map((file, idx) => (
                                <img
                                    key={file.id || idx}
                                    src={file.url ? file.url : URL.createObjectURL(file)}
                                    alt={`Gallery ${idx + 1}`}
                                    className=""
                                    style={{ cursor: "pointer" }}
                                    onClick={() => openPopup(galleryPopupItems, idx)}
                                />
                            ))):
            <div className="no-data-found">
                <div className="no-data-icon">
                  <MdHourglassEmpty  size={64} />
                </div>
                <h2>No Images Found</h2>
              </div>
                        }
                    </div>
                )}
                {/* Mobile View - 2 Images Per Row Grid */}
                {windowSize.width <= 768 && (
                    <div className="mobile-gallery-grid">
                        {
                            profileData?.gallery?.length>0?(profileData.gallery.map((file, idx) => (
                                <div className="mobile-gallery-item">
                                    <img
                                        src={file.url ? file.url : URL.createObjectURL(file)}
                                        alt={`Gallery ${idx + 1}`}
                                        className="mobile-gallery-image"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => openPopup(galleryPopupItems, idx)}
                                    />
                                </div>
                            ))):
                            <div className="no-data-found">
                                <div className="no-data-icon">
                                  <MdHourglassEmpty  size={64} />
                                </div>
                                <h2>No Images Found</h2>
                              </div>
                        }
                    </div>
                )}

            <p className="copyright-text flex items-center gap-3 w-full md:pl-[35%]! text-gray-500 mt-9!"><FaCopyright/> 2026 DNA.MBA All Rights Reserved</p>
            
            </section>
            {/* ===== LOCK SCREEN OVERLAY for non-connected users ===== */}
                  {!isConnected &&fromNetwork&& (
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
                        <Link to="/network?initialValue=find-doctors"><button className="network-lock-back-btn">
                          <span className="network-lock-back-btn-icon">←</span>
                          <span className="network-lock-back-btn-text">Back to Doctors</span>
                        </button></Link>
            
                        {/* Decorative card strips below */}
                        <div className="network-lock-preview-strips">
                          <div className="network-lock-strip" />
                          <div className="network-lock-strip network-lock-strip--short" />
                          <div className="network-lock-strip network-lock-strip--medium" />
                        </div>
                      </div>
                    </div>
                  )}

                  {showPopUp && (
                    <div className="popup-overlay" onClick={handleClosePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                      <button className="close-button" onClick={handleClosePopup}>
                        <X size={20} />
                      </button>
                      <h2>Coming Soon</h2>
                      <p>This feature is under development and will be available soon!</p>
                    </div>
                  </div>
                  )}
                  
                  <Modal
                    open={showMediaPopup}
                    onClose={()=>setShowMediaPopup(false)}
                    className='h-[100vh]! w-[100vw]! bg-black/10'
                  >
                    <MediaPopup
                      items={popupItems}
                      initialIndex={popupIndex}
                      onClose={() => setShowMediaPopup(false)}
                      getYouTubeId={getYouTubeId}
                    />                  
                  </Modal>
        </div>
    )
}


export default ProfileView