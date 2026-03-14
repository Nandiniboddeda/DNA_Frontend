export const welcomeMessages={
    morning:"Good morning! Let’s make today so awesome that yesterday gets jealous",
    afternoon:"Good Afternoon! Hope your productivity is stronger than your sleepiness.",
    evening:"Good Evening! Time to relax… or finish what you postponed",
    night:"Burning the midnight oil? Respect.",
    default:"Welcome back! We missed you"
}



export const roles=["admin","member"]

export const modulesFieldNameMapping={
    "Users":"users",
    "Role Management":"roles",
    "Members":"members",
    "Events":"events",
    "Settings":"settings",
    "Network":"network"
}

export const eventsFieldNameMapping={
    "pastEvents":"Past Events",
    "presentEvents":"Present Events",
    "upcomingEvents":"Upcoming Events"
}

export const adminModulesMapping={
  "/admin/dashboard":"Dashboard Overview",
  "/admin/users":"User Management",
  "/admin/rolemanagement":"Role Management",
  "/admin/members":"Members Management",
  "/admin/events":"Events Management",
  "/admin/payments":"Payments Management",
  "/admin/settings":"Settings",
}

 export const mockExperienceData = [
  {
    id: "65f1a2b3c4d5e6f789001",
    hospital: "Apollo Hospitals, Hyderabad",
    duration: {
      from: "2019-06",
      to: "2022-08"
    },
    role: "Senior Consultant"
  },
  {
    id: "65f1a2b3c4d5e6f789002",
    hospital: "Yashoda Hospitals, Secunderabad",
    duration: {
      from: "2016-01",
      to: "2019-05"
    },
    role: "Consultant Doctor"
  },
  {
    id: "65f1a2b3c4d5e6f789003",
    hospital: "Care Hospitals, Banjara Hills",
    duration: {
      from: "2013-07",
      to: "2015-12"
    },
    role: "Junior Doctor"
  }
];


const mockEducationData = [
  {
    id: "edu001",
    degree: "MBBS",
    university: "Osmania Medical College, Hyderabad",
    year: "2014"
  },
  {
    id: "edu002",
    degree: "MD (General Medicine)",
    university: "NIMS University, Jaipur",
    year: "2018"
  },
  {
    id: "edu003",
    degree: "DM (Cardiology)",
    university: "AIIMS, New Delhi",
    year: "2021"
  }
];

const mockAchievements = [
  {
    id: "ach001",
    name: "Best Cardiologist Award",
    organization: "Indian Medical Association",
    image: "https://via.placeholder.com/150"
  },
  {
    id: "ach002",
    name: "Excellence in Patient Care",
    organization: "Apollo Hospitals",
    image: "https://via.placeholder.com/150"
  },
  {
    id: "ach003",
    name: "Research Publication Recognition",
    organization: "AIIMS Delhi",
    image: "https://via.placeholder.com/150"
  }
];

const mockVideos = [
  {
    id: "vid001",
    title: "Video Content",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "vid002",
    title: "Video Content",
    url: "https://www.youtube.com/watch?v=9bZkp7q19f0"
  },
  {
    id: "vid003",
    title: "Video Content",
    url: "https://www.youtube.com/watch?v=l482T0yNkeo"
  }
];


const mockGallery = [
  {
    id: "img001",
    url: "https://images.unsplash.com/photo-1580281657527-47f249e8f9f5",
    caption: "Gallery Image"
  },
  {
    id: "img002",
    url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
    caption: "Gallery Image"
  },
  {
    id: "img003",
    url: "https://images.unsplash.com/photo-1584515933487-779824d29309",
    caption: "Gallery Image"
  }
];

  const authUser = {};


export const profileData = {
    profileImage: authUser?.profilepic || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    fullName: authUser?.fullName || 'Dr. Name',
    designation: authUser?.designation || 'Doctor',
    // hospitalName: authUser?.profile?.experience?.[0]?.hospital || 'Hospital Name',
    email: authUser?.email || 'email@example.com',
    phone: authUser?.phoneNo || '+1 (555) 123-4567',
    bio: authUser?.bio || 'Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here. Doctor biography will be displayed here.',
    hospitalName: authUser?.hospitalName || '',
    introVideo: authUser?.profile?.introVideo || 'https://www.youtube.com/watch?v=9XFXPFjNZEc&pp=ygUIaGk5IDIwMjI%3D',
    totalExperience: authUser?.profile?.yearsOfExperience || 0,
    workExperience: authUser?.profile?.experience ? authUser.profile.experience.map(exp => ({
      id: exp._id || Date.now(),
      hospital: exp.hospital || '',
      duration: { from: exp.from || '', to: exp.to || '' },
      role: authUser?.designation || 'Doctor'
    })) : mockExperienceData,
    //- Education: map over the array properly
    education: authUser?.profile?.education?.length
      ? authUser.profile.education.map((edu, index) => ({
        id: edu._id || index,
        degree: edu.degree || '',
        university: edu.university || '',
        year: edu.year || ''
      }))
      : mockEducationData,

    // Achievements: map over the array properly
    achievements: authUser?.profile?.achievements?.length
      ? authUser.profile.achievements.map((ach, index) => ({
        id: ach._id || index,
        name: ach.achievementsName || '',
        organization: ach.issuingOrganization || '',
        image: ach.achievementsImages || ''
      }))
      : mockAchievements,
    videos: authUser?.profile?.mediaUpload
      ? authUser.profile.mediaUpload
        .filter(item => item.type === "video")
        .map(video => ({
          id: video._id,
          title: "Video Content",
          url: video.url
        }))
      : mockVideos,

    files: [], // Files are not stored in backend
    gallery: authUser?.profile?.mediaUpload
      ? authUser.profile.mediaUpload
        .filter(item => item.type === "image")
        .map(img => ({
          id: img._id,
          url: img.url,
          caption: "Gallery Image"
        }))
      : mockGallery,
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



