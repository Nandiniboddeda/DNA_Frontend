import { useState, useRef } from "react";
import { BiImages } from "react-icons/bi";
import { BiSolidVideos } from "react-icons/bi";
import { MdEmail, MdPhone } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { Edit2, Share2, MoreVertical, ThumbsUp, Heart } from "lucide-react";
import YouTube from "react-youtube";
import "./ProfileHero.css";

/**
 * IMDb-style Hero Section for Doctor Profile
 *
 * Layout (desktop):
 * ┌─────────────┬───────────────────────────────┬──────────────┐
 * │  Profile    │        Intro Video             │  6 VIDEOS    │
 * │  Photo      │        (large, 16:9)           │  26 PHOTOS   │
 * │  + Name     │                                │              │
 * │  + Desig.   │                                │              │
 * └─────────────┴───────────────────────────────┴──────────────┘
 *
 * Props:
 *  profileData   – same shape used in ProfileView
 *  getYouTubeId  – helper fn
 *  onScrollToGallery  – fn to scroll to gallery section
 *  onScrollToVideos   – fn to scroll to videos section
 *  isOwner       – bool; shows Edit / Share vs Like / Share
 *  onEdit        – fn
 *  onShare       – fn
 *  onLike        – fn
 *  isLiked       – bool
 */
export default function ProfileHero({
  profileData = {},
  getYouTubeId = () => null,
  onScrollToGallery,
  onScrollToVideos,
  isOwner = false,
  onEdit,
  onShare,
  onLike,
  isLiked = false,
}) {
  const [ytReady, setYtReady] = useState(false);
  const playerRef = useRef(null);

  const videoId = getYouTubeId(profileData?.introVideo);

  const youtubeOpts = {
    width: "100%",
    height: "100%",
    playerVars: {
      autoplay: 0,
      controls: 1,
      rel: 0,
      modestbranding: 1,
      showinfo: 0,
      iv_load_policy: 3,
      fs: 1,
    },
  };

  const roleName = profileData?.role?.roleName
    ? profileData.role.roleName.charAt(0).toUpperCase() +
      profileData.role.roleName.slice(1).toLowerCase()
    : "";

  return (
    <section className="ph-hero" id="personal-info">
      {/* ── LEFT COLUMN: profile photo + name ── */}
      <div className="ph-left">
        <div className="ph-photo-wrap">
          <img
            src={profileData.profileImage}
            alt={profileData.fullName}
            className="ph-photo"
          />
          {/* Gradient overlay at bottom of photo */}
          <div className="ph-photo-gradient" />
        </div>

        {/* Name & designation sit below the photo card */}
        <div className="ph-identity">
          <p className="ph-name">Dr {profileData.fullName}</p>
          <p className="ph-designation">{profileData.designation}</p>
          {profileData.hospitalName && (
            <p className="ph-hospital">{profileData.hospitalName}</p>
          )}
        </div>

        {/* Contact strip */}
        <div className="ph-contact-strip">
          <a
            href={`mailto:${profileData.email}`}
            className="ph-contact-item"
            title={profileData.email}
          >
            <MdEmail className="ph-contact-icon" />
            <span className="ph-contact-text">{profileData.email}</span>
          </a>
          <div className="ph-contact-item" title={profileData.phone}>
            <MdPhone className="ph-contact-icon" />
            <span className="ph-contact-text">{profileData.phone}</span>
          </div>
          {roleName && (
            <div className="ph-contact-item">
              <FaUser className="ph-contact-icon" />
              <span className="ph-contact-text">{roleName}</span>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="ph-actions">
          {isOwner ? (
            <>
              <button className="ph-btn ph-btn-primary" onClick={onEdit}>
                <Edit2 size={14} />
                Edit Profile
              </button>
              <button className="ph-btn ph-btn-ghost" onClick={onShare}>
                <Share2 size={14} />
                Share
              </button>
            </>
          ) : (
            <>
              <button
                className={`ph-btn ph-btn-primary ${isLiked ? "ph-btn-liked" : ""}`}
                onClick={onLike}
              >
                <ThumbsUp size={14} />
                {isLiked ? "Liked" : "Like"}
              </button>
              <button className="ph-btn ph-btn-ghost" onClick={onShare}>
                <Share2 size={14} />
                Share
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── CENTER COLUMN: intro video ── */}
      <div className="ph-video-col">
        <div className="ph-video-wrap">
          {/* Skeleton shimmer while YouTube loads */}
          {!ytReady && (
            <div className="ph-video-skeleton">
              <div className="ph-skeleton-shimmer" />
              <div className="ph-skeleton-play">
                <div className="ph-skeleton-play-icon" />
              </div>
            </div>
          )}

          {videoId && (
            <YouTube
              videoId={videoId}
              opts={youtubeOpts}
              onReady={() => setYtReady(true)}
              className={`ph-yt ${ytReady ? "ph-yt-visible" : "ph-yt-hidden"}`}
              ref={playerRef}
            />
          )}

          {/* Three-dot menu (decorative, matches IMDb) */}
          <button className="ph-video-more" aria-label="More options">
            <MoreVertical size={18} />
          </button>

          {/* Like / heart row at bottom-right of video (IMDb style) */}
          <div className="ph-video-reactions">
            <span className="ph-reaction">
              <ThumbsUp size={14} /> {profileData?.stats?.patientsTreated || 19}
            </span>
            <span className="ph-reaction ph-reaction-heart">
              <Heart size={14} fill="currentColor" />{" "}
              {profileData?.stats?.awardsWon || 12}
            </span>
          </div>
        </div>
      </div>

      {/* ── RIGHT COLUMN: video & photo tiles ── */}
      <div className="ph-right">
        <button
          className="ph-media-tile"
          onClick={onScrollToVideos}
          aria-label="Go to videos section"
        >
          <div className="ph-media-tile-icon">
            <BiSolidVideos />
          </div>
          <span className="ph-media-count">
            {profileData?.videos?.length || 0} VIDEOS
          </span>
        </button>

        <button
          className="ph-media-tile"
          onClick={onScrollToGallery}
          aria-label="Go to gallery section"
        >
          <div className="ph-media-tile-icon">
            <BiImages />
          </div>
          <span className="ph-media-count">
            {profileData?.gallery?.length || 0} PHOTOS
          </span>
        </button>
      </div>
    </section>
  );
}
