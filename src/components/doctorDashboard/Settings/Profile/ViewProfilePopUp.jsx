import React, { useState, useEffect } from 'react';
import './ViewProfilePopUp.css';
import dnalogo from '../../../../assets/dnalogo.png';
import { getUserDetails } from '../../../../api/routes';
import { useGetProfileDetails, useGetUserDetails, useGetViewProfile } from '../../../../api/hooks';
import { useSearchParams } from 'react-router-dom';
import ViewProfileSkeleton from './ViewProfileSkeleton';

/* ─── DUMMY DATA ──────────────────────────────────────────────────────────── */
const DUMMY = {
  profilepic: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=700&fit=crop&crop=face',
  fullName: 'Dr. Arjun Mehta',
  designation: 'Senior Cardiologist & Heart Surgeon',
  hospitalName: 'Apollo Hospitals, Hyderabad',
  email: 'arjun.mehta@apollohospitals.com',
  phoneNo: '+91 98765 43210',
  bio: 'Dr. Arjun Mehta is a renowned cardiologist with two decades of expertise in interventional cardiology, structural heart disease, and complex coronary interventions. He completed his fellowship at Harvard Medical School and has performed over 4,000 successful cardiac procedures. His patient-centric approach combines the latest evidence-based treatments with deep compassion, earning him recognition as one of India\'s top cardiologists. He is also an active researcher and has published more than 45 peer-reviewed papers in leading international journals.',
  profile: {
    yearsOfExperience: 20,
    introVideo: 'https://www.youtube.com/watch?v=VIe8_MnMp58',
    experience: [
      { _id: '1', hospital: 'Apollo Hospitals, Hyderabad', from: 'Mar 2018', to: 'Present' },
      { _id: '2', hospital: 'Fortis Memorial Research Institute, Gurugram', from: 'Jul 2013', to: 'Feb 2018' },
      { _id: '3', hospital: 'All India Institute of Medical Sciences (AIIMS), New Delhi', from: 'Aug 2008', to: 'Jun 2013' },
      { _id: '4', hospital: 'Brigham and Women\'s Hospital, Boston', from: 'Jan 2006', to: 'Jul 2008' },
    ],
    education: [
      { _id: '1', degree: 'Fellowship — Interventional Cardiology', university: 'Harvard Medical School, USA', year: '2005' },
      { _id: '2', degree: 'DM — Cardiology', university: 'All India Institute of Medical Sciences, New Delhi', year: '2002' },
      { _id: '3', degree: 'MD — Internal Medicine', university: 'Osmania Medical College, Hyderabad', year: '1999' },
      { _id: '4', degree: 'MBBS', university: 'Osmania Medical College, Hyderabad', year: '1996' },
    ],
    achievements: [
      { _id: '1', achievementsName: 'Best Cardiologist of the Year — National Award', issuingOrganization: 'Indian Council of Medical Research (ICMR)' },
      { _id: '2', achievementsName: 'Excellence in Patient Care Award', issuingOrganization: 'Apollo Hospitals Group' },
      { _id: '3', achievementsName: 'Top 10 Cardiologists in India', issuingOrganization: 'Times Health Survey 2023' },
      { _id: '4', achievementsName: 'Best Research Paper — Structural Heart Disease', issuingOrganization: 'Cardiological Society of India' },
      { _id: '5', achievementsName: 'Padma Shri Nominee — Medicine', issuingOrganization: 'Government of India, Ministry of Home Affairs' },
    ],
    mediaUpload: [
      { _id: 'v1', type: 'video', url: 'https://www.youtube.com/watch?v=VIe8_MnMp58' },
      { _id: 'i1', type: 'image', url: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=700&h=500&fit=crop' },
      { _id: 'i2', type: 'image', url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&h=500&fit=crop' },
      { _id: 'i3', type: 'image', url: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=700&h=500&fit=crop' },
      { _id: 'i4', type: 'image', url: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=700&h=500&fit=crop' },
      { _id: 'i5', type: 'image', url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&h=500&fit=crop' },
    ],
  },
};

const getYouTubeId = (url = '') => {
  const m = url.match(/(?:youtu\.be\/|v\/|embed\/|watch\?v=|&v=)([^#&?]{11})/);
  return m ? m[1] : null;
};

const NAV = [
  { id: 'overview',     label: 'Overview'   },
  { id: 'about',        label: 'About'      },
  { id: 'experience',   label: 'Experience' },
  { id: 'education',    label: 'Education'  },
  { id: 'achievements', label: 'Awards'     },
  { id: 'videos',       label: 'Videos'     },
  { id: 'gallery',      label: 'Gallery'    },
];

/* ─── MAIN COMPONENT ─────────────────────────────────────────────────────── */
export default function ViewProfilePopUp({ onEditProfile }) {
  const [active, setActive] = useState('overview');
  const [lightbox, setLightbox] = useState(null);
  const [navOpen, setNavOpen] = useState(false);
  const [queryParams,setQueryParams]=useSearchParams()

 console.log("qyerupamarammaa",queryParams.get("userName"))
  
 const{data,isPending}=useGetProfileDetails(queryParams.get("userName"))
    console.log("Datataaa",data)
  const p = {
    profileImage: data?.profilepic || '',
    fullName:     data?.fullName || 'Dr. Name',
    designation:  data?.designation || 'Doctor',
    hospitalName: data?.hospitalName || '',
    email:        data?.email || '',
    phone:        data?.phoneNo || '',
    bio:          data?.bio || '',
    introVideo:   data?.profile?.introVideo || '',
    years:        data?.profile?.yearsOfExperience || 0,
    experience: (data?.profile?.experience || []).map(e => ({
      id: e._id, hospital: e.hospital, from: e.from, to: e.to,
      role: data?.designation?.split('&')[0]?.trim() || 'Doctor',
    })),
    education: (data?.profile?.education || []).map(e => ({
      id: e._id, degree: e.degree, university: e.university, year: e.year,
    })),
    achievements: (data?.profile?.achievements || []).map(a => ({
      id: a._id, name: a.achievementsName, organization: a.issuingOrganization,
    })),
    videos: (data?.profile?.mediaUpload || [])
      .filter(m => m.type === 'video')
      .map(v => ({ id: v._id, url: v.url })),
    gallery: (data?.profile?.mediaUpload || [])
      .filter(m => m.type === 'image')
      .map(i => ({ id: i._id, url: i.url })),
  };

  useEffect(() => { setNavOpen(false); }, [active]);

  const ytId = getYouTubeId(p.introVideo);
  const initials = p.fullName.split(' ').filter(w => w.startsWith('Dr.') === false).slice(0, 2).map(w => w[0]).join('');


  if(isPending){
    return(
        <ViewProfileSkeleton />
    )
  }

  return (
    <>
      <div className="vp">

        {/* Hamburger */}
        <button className="vp-burger" onClick={() => setNavOpen(o => !o)}>
          <span /><span /><span />
        </button>

        {/* ── SIDEBAR ── */}
        <aside className={`vp-sidebar ${navOpen ? 'open' : ''}`}>
          <div className="vp-sb-brand">
            <div className="vp-sb-logo">
              <img src={dnalogo} alt="DNA Logo" className="vp-dna-logo" />
            </div>
          </div>

          <div className="vp-sb-doc-card">
            <div className="vp-sb-photo">
              {p.profileImage
                ? <img src={p.profileImage} alt={p.fullName} />
                : <span>{initials}</span>}
            </div>
            <div className="vp-sb-doc-info">
              <strong>{p.fullName}</strong>
              <span>{p.designation.split('&')[0].trim()}</span>
            </div>
          </div>

          <nav className="vp-nav">
            {NAV.map((n, i) => (
              <button
                key={n.id}
                className={`vp-nb ${active === n.id ? 'active' : ''}`}
                onClick={() => setActive(n.id)}
                style={{ '--i': i }}
              >
                <span className="vp-nb-num">0{i + 1}</span>
                <span className="vp-nb-lbl">{n.label}</span>
                {active === n.id && <span className="vp-nb-pip" />}
              </button>
            ))}
          </nav>

          <button className="vp-edit-btn" onClick={onEditProfile}>
            <span>✎</span>
            <span>Edit Profile</span>
          </button>
        </aside>

        {navOpen && <div className="vp-mask" onClick={() => setNavOpen(false)} />}

        {/* ── MAIN ── */}
        <main className="vp-main">

          {/* ══ OVERVIEW ══ */}
          {active === 'overview' && (
            <div className="vp-anim">

              {/* HERO — white with red left strip */}
              <div className="vp-hero">
                <div className="vp-hero-accent" />

                {/* Photo */}
                <div className="vp-photo-col">
                  <div className="vp-photo-outer">
                    <div className="vp-photo-inner">
                      {p.profileImage
                        ? <img src={p.profileImage} alt={p.fullName} />
                        : <div className="vp-photo-fallback">{initials}</div>}
                    </div>
                    <div className="vp-photo-badge">
                      <span>{p.years}+</span>
                      <small>Yrs Exp.</small>
                    </div>
                  </div>
                  <div className="vp-photo-strip">
                    <span className="vp-strip-tag">Verified Physician</span>
                    <span className="vp-strip-dot">●</span>
                    <span className="vp-strip-tag">Apollo Hospitals</span>
                  </div>
                </div>

                {/* Info */}
                <div className="vp-hero-info">
                  <div className="vp-hero-pre">
                    <span className="vp-pre-line" />
                    <span>Medical Professional</span>
                  </div>
                  <h1 className="vp-hero-name">{p.fullName}</h1>
                  <p className="vp-hero-desig">{p.designation}</p>

                  <div className="vp-hero-divider" />

                  {/* Contact cards */}
                  <div className="vp-contact-grid">
                    {p.hospitalName && (
                      <div className="vp-ccard vp-ccard--red">
                        <span className="vp-ccard-icon">🏥</span>
                        <div>
                          <span className="vp-ccard-lbl">Hospital</span>
                          <span className="vp-ccard-val">{p.hospitalName}</span>
                        </div>
                      </div>
                    )}
                    {p.email && (
                      <div className="vp-ccard">
                        <span className="vp-ccard-icon">✉</span>
                        <div>
                          <span className="vp-ccard-lbl">Email</span>
                          <span className="vp-ccard-val">{p.email}</span>
                        </div>
                      </div>
                    )}
                    {p.phone && (
                      <div className="vp-ccard">
                        <span className="vp-ccard-icon">✆</span>
                        <div>
                          <span className="vp-ccard-lbl">Phone</span>
                          <span className="vp-ccard-val">{p.phone}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Intro Video Column */}
                {p.introVideo && (
                  <div className="vp-video-col">
                    <div className="vp-section-label">
                      <span className="vp-label-dot" />
                      <span>Introduction Video</span>
                    </div>
                    <div className="vp-cinema">
                      <div className="vp-cinema-topbar">
                        <span className="vp-cinema-title">{p.fullName} — Personal Introduction</span>
                        <span />
                      </div>
                      <div className="vp-cinema-body">
                        {ytId ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${ytId}?rel=0`}
                            title="intro"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="vp-cinema-iframe"
                          />
                        ) : (
                          <video controls className="vp-cinema-iframe">
                            <source src={p.introVideo} type="video/mp4" />
                          </video>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Stats band */}
              <div className="vp-stats-band">
                {[
                  { n: `${p.years}+`, l: 'Years Experience' },
                  { n: '4,200+',      l: 'Patients Treated' },
                  { n: p.experience.length, l: 'Hospitals Served' },
                  { n: '45+',         l: 'Research Papers' },
                  { n: p.achievements.length, l: 'Awards Won' },
                ].map((s, i) => (
                  <div key={s.l} className="vp-stat" style={{ '--i': i }}>
                    <span className="vp-stat-n">{s.n}</span>
                    <span className="vp-stat-l">{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ ABOUT ══ */}
          {active === 'about' && (
            <div className="vp-anim vp-pad">
              <SecHead num="01" title="About Dr. Mehta" />
              <div className="vp-about">
                <div className="vp-about-left">
                  <div className="vp-about-photo">
                    {p.profileImage
                      ? <img src={p.profileImage} alt={p.fullName} />
                      : <div className="vp-photo-fallback">{initials}</div>}
                    <div className="vp-about-photo-badge">{p.designation.split('&')[0].trim()}</div>
                  </div>
                </div>
                <div className="vp-about-right">
                  <h2 className="vp-about-name">{p.fullName}</h2>
                  <p className="vp-about-hospital">{p.hospitalName}</p>
                  <p className="vp-about-bio">{p.bio}</p>
                  <div className="vp-about-table">
                    {[
                      { icon: '🎓', label: 'Specialisation', value: p.designation },
                      { icon: '🏥', label: 'Hospital',       value: p.hospitalName },
                      { icon: '✉',  label: 'Email',          value: p.email },
                      { icon: '✆',  label: 'Phone',          value: p.phone },
                      { icon: '⏱',  label: 'Experience',     value: `${p.years}+ Years` },
                    ].filter(r => r.value).map(row => (
                      <div key={row.label} className="vp-at-row">
                        <span className="vp-at-icon">{row.icon}</span>
                        <span className="vp-at-label">{row.label}</span>
                        <span className="vp-at-value">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ══ EXPERIENCE ══ */}
          {active === 'experience' && (
            <div className="vp-anim vp-pad">
              <SecHead num="02" title="Work Experience" />
              {p.experience.length ? (
                <div className="vp-tl">
                  {p.experience.map((e, i) => (
                    <div key={e.id} className="vp-tl-item">
                      <div className="vp-tl-left">
                        <div className="vp-tl-node" />
                        {i < p.experience.length - 1 && <div className="vp-tl-line" />}
                      </div>
                      <div className="vp-tl-card">
                        <div className="vp-tlc-header">
                          <h3 className="vp-tlc-role">{e.role}</h3>
                          <span className="vp-tlc-period">{e.from} — {e.to}</span>
                        </div>
                        <p className="vp-tlc-hospital">{e.hospital}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : <Empty />}
            </div>
          )}

          {/* ══ EDUCATION ══ */}
          {active === 'education' && (
            <div className="vp-anim vp-pad">
              <SecHead num="03" title="Education" />
              {p.education.length ? (
                <div className="vp-edu">
                  {p.education.map((e, i) => (
                    <div key={e.id} className="vp-edu-card" style={{ '--ei': i }}>
                      <div className="vp-edu-year">{e.year}</div>
                      <div className="vp-edu-body">
                        <div className="vp-edu-deg">{e.degree}</div>
                        <div className="vp-edu-uni">{e.university}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : <Empty />}
            </div>
          )}

          {/* ══ ACHIEVEMENTS ══ */}
          {active === 'achievements' && (
            <div className="vp-anim vp-pad">
              <SecHead num="04" title="Achievements & Awards" />
              {p.achievements.length ? (
                <div className="vp-ach-grid">
                  {p.achievements.map((a, i) => (
                    <div key={a.id} className="vp-ach-card" style={{ '--ai': i }}>
                      <div className="vp-ach-icon">✦</div>
                      <div className="vp-ach-body">
                        <div className="vp-ach-name">{a.name}</div>
                        <div className="vp-ach-org">{a.organization}</div>
                      </div>
                      <div className="vp-ach-num">{String(i + 1).padStart(2, '0')}</div>
                    </div>
                  ))}
                </div>
              ) : <Empty />}
            </div>
          )}

          {/* ══ VIDEOS ══ */}
          {active === 'videos' && (
            <div className="vp-anim vp-pad">
              <SecHead num="05" title="Videos & Media" />
              {p.videos.length ? (
                <div className="vp-vids-grid">
                  {p.videos.map(v => {
                    const yid = getYouTubeId(v.url);
                    return (
                      <div key={v.id} className="vp-vid-card">
                        {yid ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${yid}?rel=0`}
                            title="vid" frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen className="vp-vid-frame"
                          />
                        ) : (
                          <video controls className="vp-vid-frame">
                            <source src={v.url} type="video/mp4" />
                          </video>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : <Empty />}
            </div>
          )}

          {/* ══ GALLERY ══ */}
          {active === 'gallery' && (
            <div className="vp-anim vp-pad">
              <SecHead num="06" title="Gallery" />
              {p.gallery.length ? (
                <div className="vp-gallery">
                  {p.gallery.map((img, i) => (
                    <div
                      key={img.id}
                      className={`vp-gal-tile ${i === 0 || i === 3 ? 'tall' : ''}`}
                      onClick={() => setLightbox(img.url)}
                    >
                      <img src={img.url} alt="gallery" />
                      <div className="vp-gal-hover">
                        <span>⤢ View</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : <Empty />}
            </div>
          )}

        </main>

        {/* Lightbox */}
        {lightbox && (
          <div className="vp-lb" onClick={() => setLightbox(null)}>
            <button className="vp-lb-close" onClick={() => setLightbox(null)}>✕</button>
            <img src={lightbox} alt="preview" onClick={e => e.stopPropagation()} />
          </div>
        )}
      </div>
    </>
  );
}

/* ─── Sub-components ─────────────────────────────────────────────────────── */
const SecHead = ({ num, title }) => (
  <div className="vp-sechead">
    <span className="vp-sechead-num">{num}</span>
    <h2 className="vp-sechead-title">{title}</h2>
    <div className="vp-sechead-line" />
  </div>
);
const Empty = () => (
  <div className="vp-empty">
    <p>No records available yet.</p>
  </div>
);

