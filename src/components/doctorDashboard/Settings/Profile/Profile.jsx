import React, { useState, useRef, useContext, useEffect } from 'react';

import { User, Upload, Plus, X, Award, BookOpen, Briefcase, Camera, Video, FileText, MapPin, Mail, Phone, Calendar, GraduationCap, Star, Trash2, Edit, Eye, ArrowLeft } from 'lucide-react';

import './Profile.css';

import { AuthContext } from '../../../../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import MiniProfileDrawer from '../../../../reusableComponents/MiniDrawer';
import useWindowSize from '../../../../helpers/windowSize';
import ProfilePhotoCropper, { dataURLtoBlob } from './ProfilePhotoCropper';
import { Modal } from '@mui/material';

// Profile page section navigation items
const profileSections = [
  { id: 'personal-info', label: 'Personal Information', icon: User },
  { id: 'professional-info', label: 'Professional Information', icon: Briefcase },
  { id: 'languages', label: 'Languages', icon: BookOpen },
  { id: 'expertise-skills', label: 'Expertise & Skills', icon: Star },
  { id: 'work-experience', label: 'Work Experience', icon: Briefcase },
  { id: 'education', label: 'Education Details', icon: GraduationCap },
  { id: 'achievements', label: 'Achievements', icon: Award },
  { id: 'awards', label: 'Awards', icon: Star },
  { id: 'media-upload', label: 'Media Upload', icon: Video }
];



const Profile = ({ onMenuClick, onBack }) => {

  const { updateProfile, authUser } = useContext(AuthContext);
  const [activeSection, setActiveSection] = useState('personal-info');
  const [profilePhoto, setProfilePhoto] = useState(false)
  const sidebarRef = useRef(null);
  const windowSize = useWindowSize()
  let detailsToUpdate = authUser

  const { state } = useLocation();


  const memberDetails = state?.memberDetails

  if (memberDetails) {
    detailsToUpdate = memberDetails
  }


  const [profileData, setProfileData] = useState({

    profileImage: '',

    fullName: '',

    email: '',

    phone: '',

    bio: '',

    designation: '',

    hospitalName: '',

    totalExperience: '',

    introVideo: '',

    languages: [],

    skills: [],

    workExperience: [],

    education: [],

    achievements: [],

    awards: [],

    videos: [],

    mediaImages: [],

  });



  const [errors, setErrors] = useState({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submitMessage, setSubmitMessage] = useState('');



  const [newInterest, setNewInterest] = useState('');

  const [newSkill, setNewSkill] = useState('');

  const fileInputRef = useRef(null);

  const awardImagesRef = useRef(null);

  const filesRef = useRef(null);



  // Populate profile data with authUser data when component loads or authUser changes
  useEffect(() => {
    if (detailsToUpdate) {
      console.log('Populating profile with detailsToUpdate data:', detailsToUpdate);

      const mediaUpload = detailsToUpdate.profile?.mediaUpload || [];

      const videos = mediaUpload
        .filter(item => item.type === "video")
        .map(item => ({
          id: item._id,
          url: item.url
        }));

      const images = mediaUpload
        .filter(item => item.type === "image")
        .map(item => ({
          id: item._id,
          url: item.url
        }));

      setProfileData(prev => ({
        ...prev,
        profileImage: detailsToUpdate.profilepic || '',
        fullName: detailsToUpdate.fullName || '',
        email: detailsToUpdate.email || '',
        phone: detailsToUpdate.phoneNo || '',
        bio: detailsToUpdate.bio || '',
        designation: detailsToUpdate.designation || '',
        hospitalName: detailsToUpdate.hospitalName || '',
        totalExperience: detailsToUpdate.profile?.yearsOfExperience || '',
        introVideo: detailsToUpdate.profile?.introVideo || '',
        languages: detailsToUpdate.profile?.languages || [],
        skills: detailsToUpdate.profile?.skills || [],
        workExperience: detailsToUpdate.profile?.experience ? detailsToUpdate.profile.experience.map(exp => ({
          id: exp._id || Date.now(),
          hospital: exp.hospital || '',
          duration: {
            from: exp.from || '',
            to: exp.to || ''
          }
        })) : [],
        education: detailsToUpdate.profile?.education?.length ? detailsToUpdate.profile.education.map(edu => ({
          id: edu._id || Date.now(),
          degree: edu.degree || '',
          university: edu.university || '',
          year: edu.year || ''
        })) : [],
        achievements: detailsToUpdate.profile?.achievements?.length ? detailsToUpdate.profile.achievements.map(ach => ({
          id: ach._id || Date.now(),
          name: ach.achievementsName || '',
          organization: ach.issuingOrganization || ''
        })) : [],
        awards: detailsToUpdate.profile?.awards?.length ? detailsToUpdate.profile.awards.map(awd => ({
          id: awd._id || Date.now(),
          name: awd.awardsName || '',
          organization: awd.issuingOrganization || '',
          year: awd.year || ''
        })) : [],
        // interests: detailsToUpdate.profile?.Interests || [],
        videos,
        mediaImages: images
      }));
    }
  }, [detailsToUpdate]);



  const handleInputChange = (e) => {

    const { name, value } = e.target;

    setProfileData(prev => ({

      ...prev,

      [name]: value

    }));

  };



  const handleProfileImageUpload = (e) => {

    const file = e.target.files[0];

    if (file) {

      const reader = new FileReader();

      reader.onloadend = () => {

        setProfileData(prev => ({

          ...prev,

          profileImage: reader.result

        }));

      };

      reader.readAsDataURL(file);

    }

  };



  const addWorkExperience = () => {

    setProfileData(prev => ({

      ...prev,

      workExperience: [

        ...prev.workExperience,

        { id: Date.now(), hospital: '', duration: { from: '', to: '' } }

      ]

    }));

  };



  const updateWorkExperience = (id, field, value) => {

    setProfileData(prev => ({

      ...prev,

      workExperience: prev.workExperience.map(exp =>

        exp.id === id ? { ...exp, [field]: value } : exp

      )

    }));

  };



  const removeWorkExperience = (id) => {

    setProfileData(prev => ({

      ...prev,

      workExperience: prev.workExperience.filter(exp => exp.id !== id)

    }));

  };



  const addEducation = () => {

    setProfileData(prev => ({

      ...prev,

      education: [

        ...prev.education,

        { id: Date.now(), degree: '', university: '', year: '' }

      ]

    }));

  };



  const updateEducation = (id, field, value) => {

    setProfileData(prev => ({

      ...prev,

      education: prev.education.map(edu =>

        edu.id === id ? { ...edu, [field]: value } : edu

      )

    }));

  };



  const removeEducation = (id) => {

    setProfileData(prev => ({

      ...prev,

      education: prev.education.filter(edu => edu.id !== id)

    }));

  };



  const addAchievement = () => {

    setProfileData(prev => ({

      ...prev,

      achievements: [

        ...prev.achievements,

        { id: Date.now(), name: '', organization: '' }

      ]

    }));

  };



  const updateAchievement = (id, field, value) => {

    setProfileData(prev => ({

      ...prev,

      achievements: prev.achievements.map(ach =>

        ach.id === id ? { ...ach, [field]: value } : ach

      )

    }));

  };



  const removeAchievement = (id) => {

    setProfileData(prev => ({

      ...prev,

      achievements: prev.achievements.filter(ach => ach.id !== id)

    }));

  };



  const addAward = () => {

    setProfileData(prev => ({

      ...prev,

      awards: [

        ...prev.awards,

        { id: Date.now(), name: '', organization: '', year: '' }

      ]

    }));

  };



  const updateAward = (id, field, value) => {

    setProfileData(prev => ({

      ...prev,

      awards: prev.awards.map(awd =>

        awd.id === id ? { ...awd, [field]: value } : awd

      )

    }));

  };



  const removeAward = (id) => {

    setProfileData(prev => ({

      ...prev,

      awards: prev.awards.filter(awd => awd.id !== id)

    }));

  };



  const handleAwardImagesUpload = (e) => {
    const files = Array.from(e.target.files);

    setProfileData(prev => ({
      ...prev,
      mediaImages: [...prev.mediaImages, ...files]
    }));
  };




  const removeAwardImage = (index) => {

    setProfileData(prev => ({

      ...prev,

      mediaImages: prev.mediaImages.filter((_, i) => i !== index)
    }));

  };



  const addVideo = () => {

    setProfileData(prev => ({

      ...prev,

      videos: [...prev.videos, { id: Date.now(), url: '' }]

    }));

  };



  const updateVideo = (id, url) => {

    setProfileData(prev => ({

      ...prev,

      videos: prev.videos.map(video =>

        video.id === id ? { ...video, url } : video

      )

    }));

  };



  const removeVideo = (id) => {

    setProfileData(prev => ({

      ...prev,

      videos: prev.videos.filter(video => video.id !== id)

    }));

  };





  // const addInterest = () => {

  //   if (newInterest.trim()) {

  //     setProfileData(prev => ({

  //       ...prev,

  //       interests: [...prev.interests, newInterest.trim()]

  //     }));

  //     setNewInterest('');

  //   }

  // };



  // const removeInterest = (index) => {

  //   setProfileData(prev => ({

  //     ...prev,

  //     interests: prev.interests.filter((_, i) => i !== index)

  //   }));

  // };



  const handleInterestKeyPress = (e) => {

    if (e.key === 'Enter') {

      e.preventDefault();

      addInterest();

    }

  };



  // Language and Skills handler functions

  const addLanguage = () => {

    setProfileData(prev => ({

      ...prev,

      languages: [...prev.languages, { id: Date.now(), name: '', proficiency: '' }]

    }));

  };



  const updateLanguage = (id, field, value) => {

    setProfileData(prev => ({

      ...prev,

      languages: prev.languages.map(lang =>

        lang.id === id ? { ...lang, [field]: value } : lang

      )

    }));

  };



  const removeLanguage = (id) => {

    setProfileData(prev => ({

      ...prev,

      languages: prev.languages.filter(lang => lang.id !== id)

    }));

  };



  const addSkill = () => {

    if (newSkill.trim()) {

      setProfileData(prev => ({

        ...prev,

        skills: [...prev.skills, { id: Date.now(), name: newSkill.trim() }]

      }));

      setNewSkill('');

    }

  };



  const updateSkill = (id, name) => {

    setProfileData(prev => ({

      ...prev,

      skills: prev.skills.map(skill =>

        skill.id === id ? { ...skill, name } : skill

      )

    }));

  };



  const removeSkill = (id) => {

    setProfileData(prev => ({

      ...prev,

      skills: prev.skills.filter(skill => skill.id !== id)

    }));

  };



  const handleSkillKeyPress = (e) => {

    if (e.key === 'Enter') {

      e.preventDefault();

      addSkill();

    }

  };



  const validateForm = () => {

    const newErrors = {};



    if (!profileData.fullName.trim()) {

      newErrors.fullName = 'Full name is required';

    }



    if (!profileData.email.trim()) {

      newErrors.email = 'Email is required';

    } else if (!/\S+@\S+\.\S+/.test(profileData.email)) {

      newErrors.email = 'Email is invalid';

    }



    if (!profileData.phone.trim()) {

      newErrors.phone = 'Phone number is required';

    } else if (!/^\+?[\d\s\-\(\)]+$/.test(profileData.phone)) {

      newErrors.phone = 'Phone number is invalid';

    }



    if (!profileData.designation.trim()) {

      newErrors.designation = 'Designation is required';

    }







    if (profileData.totalExperience && (isNaN(profileData.totalExperience) || profileData.totalExperience < 0)) {

      newErrors.totalExperience = 'Years of experience must be a positive number';

    }



    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };



  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(" Save Profile clicked");

    if (!validateForm()) {
      console.log(" Validation failed", errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("fullName", profileData.fullName);
      formData.append("email", profileData.email);
      formData.append("phoneNo", profileData.phone?.toString());
      formData.append("bio", profileData.bio || '');
      formData.append("designation", profileData.designation);
      formData.append("yearsOfExperience", profileData.totalExperience || '');
      formData.append("introVideo", profileData.introVideo || '');
      formData.append("hospitalName", profileData.hospitalName || '');
      // Handle profile image - only append if it exists and is a data URL
      if (profileData.profileImage && profileData.profileImage.startsWith('data:')) {
        try {
          formData.append("profilepic", dataURLtoBlob(profileData.profileImage));
        } catch (error) {
          console.error('Error processing profile image:', error);
        }
      }
      formData.append("experience", JSON.stringify(profileData.workExperience));
      formData.append("education", JSON.stringify(profileData.education));
      formData.append("achievements", JSON.stringify(profileData.achievements));
      formData.append("awards", JSON.stringify(profileData.awards));
      formData.append("languages", JSON.stringify(profileData.languages));
      formData.append("skills", JSON.stringify(profileData.skills));

      profileData.videos.forEach(video => {
        if (video.url) {
          formData.append("mediaUpload", JSON.stringify({ type: "video", url: video.url }));
        }
      });

      profileData.mediaImages.forEach(file => {
        if (file instanceof File) {
          formData.append("mediaUploadImages", file);
        } else if (file.url) {
          formData.append("existingImages", file.url);
        }
      });

      console.log(" FormData built, calling updateProfile");
      const result = await updateProfile(formData);

      // Handle success response
      if (result?.success) {
        setSubmitMessage('Profile updated successfully!');
      }

    } catch (err) {
      console.error("❌ Submit error:", err);
      setSubmitMessage(err?.response?.data?.message || err?.message || 'Error saving profile');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Check if user data exists
  if (!detailsToUpdate) {
    return (
      <div className="view-profile-container">
        <div className="no-data-found">
          <div className="no-data-icon">
            <User size={64} />
          </div>
          <h2>No Profile Data Found</h2>
          <p>Please complete your profile information to see your details here.</p>
        </div>
      </div>
    );
  }



  return (
    <div className="doc-edit-page-wrapper">
      {onBack && (
        <button className="doc-edit-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
          Back
        </button>
      )}
      
      {/* Profile Page Sidebar */}
      {windowSize.width > 768 && <aside className="doc-edit-page-sidebar" ref={sidebarRef}>
        <nav className="doc-edit-page-nav">
          <h3 className="doc-edit-page-nav-title">Profile Sections</h3>
          {profileSections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                className={`doc-edit-page-nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => scrollToSection(section.id)}
              >
                <Icon size={18} />
                <span>{section.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
      }
      {/* <div style={{ marginLeft: 80, padding: "40px" }}>
        <section id="personal-info">Personal Info Content</section>
        <section id="professional-info">Professional Info</section>
        <section id="work-experience">Work Experience</section>
        <section id="education">Education</section>
        <section id="achievements">Achievements</section>
        <section id="media-upload">Media Upload</section>
      </div> */}


      {/* Main Content Area */}
      <div className="doc-edit-main-area">
        {/* Top Right View Profile Button */}
        <div className="doc-edit-page-top-right">
          <Link to="/profile">
            <button
              className="doc-edit-page-view-btn"
              onClick={() => onMenuClick('Settings > View Profile')}
            >
              <Eye size={16} />
              View Profile
            </button>
          </Link>
        </div>

        {/* Original Profile Content */}
        <div className="doc-edit-container">

          <div className="doc-edit-header">

            <h1 className="doc-edit-title">Doctor Profile</h1>

            <p className="doc-edit-subtitle">Manage your professional information</p>

          </div>



          <div className="card doc-edit-header-section">

            <div className="doc-edit-image-container">

              <div className="doc-edit-image-wrapper">

                {profileData.profileImage ? (

                  <img src={profileData.profileImage} alt="Profile" className="doc-edit-image" />

                ) : (

                  <div className="doc-edit-image-placeholder">

                    <User size={48} />

                  </div>

                )}

                <button

                  className="doc-edit-image-upload-btn"

                  onClick={() => setProfilePhoto(true)}

                >

                  <Camera size={20} />

                </button>

              </div>

              <input

                ref={fileInputRef}

                type="file"

                accept="image/*"

                onChange={handleProfileImageUpload}

                className="hidden"

              />

            </div>

            <div className="doc-edit-info">

              <h2 className="doctor-name">{profileData.fullName || 'Dr. John Doe'}</h2>

              <p className="doctor-designation">{profileData.designation || 'Cardiologist'}</p>

            </div>

          </div>



          <div id="personal-info" className="card">

            <h3 className="doc-edit-section-title">

              <User size={20} />

              Personal Information

            </h3>

            <div className="form-grid">

              <div className="form-group">

                <label>Full Name</label>

                <input

                  type="text"

                  name="fullName"

                  value={profileData.fullName}

                  onChange={handleInputChange}

                  placeholder="Dr. John Doe"

                  className={errors.fullName ? 'error' : ''}

                />

                {errors.fullName && <span className="error-message">{errors.fullName}</span>}

              </div>

              <div className="form-group">

                <label>Email</label>

                <input

                  type="email"

                  name="email"

                  value={profileData.email}

                  onChange={handleInputChange}

                  placeholder="john.doe@hospital.com"

                  className={errors.email ? 'error' : ''}

                />

                {errors.email && <span className="error-message">{errors.email}</span>}

              </div>

              <div className="form-group">

                <label>Phone Number</label>

                <input

                  type="tel"

                  name="phone"

                  value={profileData.phone}

                  onChange={handleInputChange}

                  placeholder="+1 (555) 123-4567"

                  className={errors.phone ? 'error' : ''}

                />

                {errors.phone && <span className="error-message">{errors.phone}</span>}

              </div>

            </div>

          </div>



          <div id="professional-info" className="card">

            <h3 className="doc-edit-section-title">

              <Briefcase size={20} />

              Professional Information

            </h3>

            <div className="form-grid">

              <div className="form-group full-width">

                <label>Bio / About</label>

                <textarea
                  name="bio"
                  value={profileData.bio}
                  onChange={handleInputChange}
                  placeholder="Tell us about your professional background and expertise..."
                  rows={4}
                />

              </div>

              <div className="form-group full-width">

                <label>Intro Video URL</label>

                <input

                  type="url"

                  name="introVideo"

                  value={profileData.introVideo || ''}

                  onChange={handleInputChange}

                  placeholder="https://youtube.com/watch?v=..."

                  className="intro-video-input"

                />

                <small className="input-hint">Add a YouTube or Vimeo video link to introduce yourself</small>

              </div>

              <div className="form-group">

                <label>Designation</label>

                <input

                  type="text"

                  name="designation"

                  value={profileData.designation}

                  onChange={handleInputChange}

                  placeholder="Senior Cardiologist"

                  className={errors.designation ? 'error' : ''}

                />

                {errors.designation && <span className="error-message">{errors.designation}</span>}

              </div>

              <div className="form-group">

                <label>Hospital Name</label>

                <input

                  type="text"

                  name="hospitalName"

                  value={profileData.hospitalName}

                  onChange={handleInputChange}

                  placeholder="City Medical Center"

                  className={errors.hospitalName ? 'error' : ''}

                />

                {errors.hospitalName && <span className="error-message">{errors.hospitalName}</span>}

              </div>

              <div className="form-group">

                <label>Total Years of Experience</label>

                <input

                  type="number"

                  name="totalExperience"

                  value={profileData.totalExperience}

                  onChange={handleInputChange}

                  placeholder="15"

                  className={errors.totalExperience ? 'error' : ''}

                />

                {errors.totalExperience && <span className="error-message">{errors.totalExperience}</span>}

              </div>

            </div>

          </div>



          <div id="languages" className="card">
            <h3 className="doc-edit-section-title">
              <BookOpen size={20} />
              Languages
            </h3>
            <div className="languages-list">
              {profileData.languages.map((lang) => (
                <div key={lang.id} className="language-item">
                  <div className="language-header">
                    <button
                      className="remove-btn"
                      onClick={() => removeLanguage(lang.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Language</label>
                      <input
                        type="text"
                        value={lang.name}
                        onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                        placeholder="English"
                      />
                    </div>
                    <div className="form-group">
                      <label>Proficiency</label>
                      <select
                        value={lang.proficiency}
                        onChange={(e) => updateLanguage(lang.id, 'proficiency', e.target.value)}
                      >
                        <option value="">Select Proficiency</option>
                        <option value="Basic">Basic</option>
                        <option value="Conversational">Conversational</option>
                        <option value="Professional">Professional</option>
                        <option value="Native">Native</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="add-btn" onClick={addLanguage}>
              <Plus size={16} />
              Add Language
            </button>
          </div>


          <div id="expertise-skills" className="card">
            <h3 className="doc-edit-section-title">
              <Star size={20} />
              Expertise & Skills
            </h3>
            <div className="skills-section">
              <div className="skills-input-container">
                <div className="form-group">
                  <label>Add Skill</label>
                  <div className="skill-input-wrapper">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="e.g., Cardiac Surgery, Diabetes Management"
                      onKeyPress={handleSkillKeyPress}
                    />
                    <button
                      className="add-skill-btn"
                      onClick={addSkill}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="skills-list">
                {profileData.skills.map((skill) => (
                  <div key={skill.id} className="skill-item">
                    <span className="skill-name">{skill.name}</span>
                    <button
                      className="remove-skill-btn"
                      onClick={() => removeSkill(skill.id)}
                      title="Remove skill"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>


          <div id="work-experience" className="card">

            <h3 className="doc-edit-section-title">

              <Briefcase size={20} />

              Work Experience

            </h3>

            <div className="experience-list">

              {profileData.workExperience.map((exp) => (

                <div key={exp.id} className="experience-item">

                  <div className="experience-header">



                    <button

                      className="remove-btn"

                      onClick={() => removeWorkExperience(exp.id)}

                    >

                      <Trash2 size={16} />

                    </button>

                  </div>

                  <div className="form-grid">

                    <div className="form-group">

                      <label>Hospital Name</label>

                      <input

                        type="text"

                        value={exp.hospital}

                        onChange={(e) => updateWorkExperience(exp.id, 'hospital', e.target.value)}

                        placeholder="Hospital Name"

                      />

                    </div>

                    <div className="form-group">

                      <label>From</label>

                      <input

                        type="month"

                        value={exp.duration?.from || ''}

                        min="1950-01"

                        max="2030-12"

                        onChange={(e) => updateWorkExperience(exp.id, 'duration', { ...(exp.duration || {}), from: e.target.value })}

                      />

                    </div>

                    <div className="form-group">

                      <label>To</label>

                      <input

                        type="month"

                        value={exp.duration?.to || ''}

                        min="1950-01"

                        max="2030-12"

                        onChange={(e) => updateWorkExperience(exp.id, 'duration', { ...(exp.duration || {}), to: e.target.value })}

                      />

                    </div>

                  </div>

                </div>

              ))}

            </div>

            <button className="add-btn" onClick={addWorkExperience}>

              <Plus size={16} />

              Add Experience

            </button>

          </div>



          <div id="education" className="card">

            <h3 className="doc-edit-section-title">

              <GraduationCap size={20} />

              Education Details

            </h3>

            <div className="education-list">

              {profileData.education.map((edu) => (

                <div key={edu.id} className="education-item">

                  <div className="education-header">



                    <button

                      className="remove-btn"

                      onClick={() => removeEducation(edu.id)}

                    >

                      <Trash2 size={16} />

                    </button>

                  </div>

                  <div className="form-grid">

                    <div className="form-group">

                      <label>Degree Name</label>

                      <input

                        type="text"

                        value={edu.degree}

                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}

                        placeholder="MBBS, MD, etc."

                      />

                    </div>

                    <div className="form-group">

                      <label>University Name</label>

                      <input

                        type="text"

                        value={edu.university}

                        onChange={(e) => updateEducation(edu.id, 'university', e.target.value)}

                        placeholder="University Name"

                      />

                    </div>

                    <div className="form-group">

                      <label>Year of Completion</label>

                      <input

                        type="number"

                        value={edu.year}

                        onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}

                        placeholder="2020"

                        min="1950"

                        max={new Date().getFullYear()}

                      />

                    </div>

                  </div>

                </div>

              ))}

            </div>

            <button className="add-btn" onClick={addEducation}>

              <Plus size={16} />

              Add Education

            </button>

          </div>



          <div id="achievements" className="card">

            <h3 className="doc-edit-section-title">

              <Award size={20} />

              Achievements

            </h3>

            <div className="achievements-list">

              {profileData.achievements.map((ach) => (

                <div key={ach.id} className="achievement-item">

                  <div className="achievement-header">



                    <button

                      className="remove-btn"

                      onClick={() => removeAchievement(ach.id)}

                    >

                      <Trash2 size={16} />

                    </button>

                  </div>

                  <div className="form-grid">

                    <div className="form-group">

                      <label>Achievement Name</label>

                      <input

                        type="text"

                        value={ach.name}

                        onChange={(e) => updateAchievement(ach.id, 'name', e.target.value)}

                        placeholder="Research Publication, Medical Innovation, etc."

                      />

                    </div>

                    <div className="form-group">

                      <label>Organization</label>

                      <input

                        type="text"

                        value={ach.organization}

                        onChange={(e) => updateAchievement(ach.id, 'organization', e.target.value)}

                        placeholder="Medical Institution, Research Center, etc."

                      />

                    </div>

                  </div>

                </div>

              ))}

            </div>

            <button className="add-btn" onClick={addAchievement}>

              <Plus size={16} />

              Add Achievement

            </button>

          </div>



          <div id="awards" className="card">

            <h3 className="doc-edit-section-title">

              <Star size={20} />

              Awards

            </h3>

            <div className="awards-list">

              {profileData.awards.map((awd) => (

                <div key={awd.id} className="award-item">

                  <div className="award-header">



                    <button

                      className="remove-btn"

                      onClick={() => removeAward(awd.id)}

                    >

                      <Trash2 size={16} />

                    </button>

                  </div>

                  <div className="form-grid">

                    <div className="form-group">

                      <label>Award Name</label>

                      <input

                        type="text"

                        value={awd.name}

                        onChange={(e) => updateAward(awd.id, 'name', e.target.value)}

                        placeholder="Best Doctor Award, Excellence Award, etc."

                      />

                    </div>

                    <div className="form-group">

                      <label>Organization</label>

                      <input

                        type="text"

                        value={awd.organization}

                        onChange={(e) => updateAward(awd.id, 'organization', e.target.value)}

                        placeholder="Medical Association, Hospital, etc."

                      />

                    </div>

                    <div className="form-group">

                      <label>Year</label>

                      <input

                        type="number"

                        value={awd.year}

                        onChange={(e) => updateAward(awd.id, 'year', e.target.value)}

                        placeholder="2023"

                        min="1950"

                        max={new Date().getFullYear()}

                      />

                    </div>

                  </div>

                </div>

              ))}

            </div>

            <button className="add-btn" onClick={addAward}>

              <Plus size={16} />

              Add Award

            </button>

          </div>



          <div id="media-upload" className="card">

            <h3 className="doc-edit-section-title">

              <Video size={20} />

              Media Upload

            </h3>



            <div className="videos-section">

              <h4>Videos</h4>

              {profileData.videos.map((video) => (

                <div key={video.id} className="video-item">

                  <input

                    type="url"

                    value={video.url}

                    onChange={(e) => updateVideo(video.id, e.target.value)}

                    placeholder="https://youtube.com/watch?v=..."

                  />

                  <button

                    className="remove-btn"

                    onClick={() => removeVideo(video.id)}

                  >

                    <Trash2 size={16} />

                  </button>

                </div>

              ))}

              <button className="add-btn" onClick={addVideo}>

                <Plus size={16} />

                Add Video

              </button>

            </div>



            <div className="award-images-section">

              <h4>Gallery</h4>

              <button

                className="upload-btn"

                onClick={() => awardImagesRef.current?.click()}

              >

                <Upload size={16} />

                Upload Gallery Images

              </button>

              <input

                ref={awardImagesRef}

                type="file"

                accept="image/*"

                multiple

                onChange={handleAwardImagesUpload}

                className="hidden"

              />

              <div className="image-gallery">

                {profileData.mediaImages.map((file, index) => (
                  <div key={index} className="image-item">
                    <img
                      src={file.url ? file.url : URL.createObjectURL(file)}
                      alt={`Gallery ${index + 1}`}
                    />
                    <button
                      className="image-remove-btn"
                      onClick={() => removeAwardImage(index)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}


              </div>

            </div>

          </div>







          {submitMessage && (

            <div className={`submit-message ${submitMessage.includes('Error') ? 'error' : 'success'}`}>

              {submitMessage}

            </div>

          )}

          <div className="save-section">

            <button

              className="save-btn"

              onClick={handleSubmit}

              disabled={isSubmitting}

            >

              {isSubmitting ? 'Saving...' : 'Save Profile'}

            </button>

          </div>

        </div>
      </div>

      <Modal
        open={profilePhoto}
        onClose={() => setProfilePhoto(false)}
        className='h-full w-full flex items-center justify-center'>{
          <ProfilePhotoCropper
            onCropComplete={(dataUrl, blob) => {
              // dataUrl → for preview
              // blob → for server upload via FormData
              console.log("cropCompletee", { dataUrl, blob })
              // fileInputRef.current.files[0]=dataUrl
              setProfilePhoto(false)
              setProfileData(prev => ({

                ...prev,

                profileImage: dataUrl

              }));

            }}
          />
        }</Modal>
    </div>

  );

};



export default Profile;