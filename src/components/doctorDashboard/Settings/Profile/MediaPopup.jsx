import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import YouTube from "react-youtube";

/**
 * MediaPopup — unified fullscreen popup for videos & gallery images.
 *
 * Props:
 *  items       : array of { id, url, type: 'video'|'image', caption? }
 *  initialIndex: which item to open on
 *  onClose     : callback to close the popup
 *  getYouTubeId: (url) => videoId  — required when type==='video'
 */
export function MediaPopup({ items = [], initialIndex = 0, onClose, getYouTubeId, mediaType }) {
  const [current, setCurrent] = useState(initialIndex);

  const total = items.length;
  const item = items[current];
  const isVideoType = mediaType === 'Videos';

  const prev = useCallback(() => setCurrent(i => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setCurrent(i => (i + 1) % total), [total]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next, onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  if (!item || items.length === 0) {
    return (
      <div className="up-modal-overlay" onClick={onClose}>
        <div className="up-modal-box" onClick={e => e.stopPropagation()}>
          <button className="up-modal-close" onClick={onClose}><X size={24} /></button>
          <div className="up-modal-body" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 20px',
            color: '#666',
            textAlign: 'center',
            minHeight: '300px'
          }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
              {isVideoType ? (
                <>
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </>
              ) : (
                <>
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </>
              )}
            </svg>
            <p style={{ fontSize: '18px', margin: 0 }}>
              {isVideoType ? 'No videos available' : 'No photos available'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const youtubeOpts = {
    width: "100%",
    height: "100%",
    playerVars: { 
      autoplay: 1, // Auto-start video for immediate playback
      controls: 1, // Enable controls for play/pause/stop
      rel: 0, 
      modestbranding: 1,
      fs: 0, // Disable fullscreen button
      iv_load_policy: 3, // Hide video annotations
      cc_load_policy: 0, // Hide closed captions
      showinfo: 0, // Hide video info
      playsinline: 1, // Play inline on mobile - critical for mobile
      disablekb: 0, // Enable keyboard controls for better mobile control
      enablejsapi: 1, // Enable JavaScript API for better control
      origin: window.location.origin, // Set origin for security
      start: 0, // Start from beginning
      mute: 1, // Start muted for faster autoplay
      loop: 1, // Loop the video
      playlist: getYouTubeId(item.url), // Required for looping
    },
  };

  return (
    <div className="up-modal-overlay" onClick={onClose}>
      <div className="up-modal-box" onClick={e => e.stopPropagation()}>
        <button className="up-modal-close" onClick={onClose}><X size={24} /></button>
        <div className="up-modal-body">
          {items[0]?.type === "video" ? (
            // Show all videos in grid format when type is video
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '12px'
            }}>
              {items.map((video, index) => (
                <div key={video.id} style={{
                  background: '#1a1a1a',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid #333',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}>
                  {video.url?.includes("youtube.com") || video.url?.includes("youtu.be") ? (
                    <YouTube
                      key={`${index}-${getYouTubeId(video.url)}`}
                      videoId={getYouTubeId(video.url)}
                      opts={{
                        width: "100%",
                        height: "200",
                        playerVars: { 
                          autoplay: 0,
                          controls: 1,
                          rel: 0,
                          modestbranding: 1,
                          fs: 0,
                          iv_load_policy: 3,
                          cc_load_policy: 0,
                          showinfo: 0,
                          playsinline: 1,
                          disablekb: 0,
                          enablejsapi: 1,
                          origin: window.location.origin,
                          start: 0,
                          mute: 1,
                          loop: 0
                        }
                      }}
                      className="media-popup-youtube"
                      style={{ width: '100%', height: '200px' }}
                    />
                  ) : video.url?.includes("drive.google.com") ? (
                    <iframe
                      width="100%"
                      height="200"
                      src={`https://drive.google.com/file/d/${getDriveId(video.url)}/preview`}
                      allow="autoplay"
                      allowFullScreen
                      title={video.caption}
                      style={{ border: 'none' }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      height: '200px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#0a0a0a'
                    }}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="23 7 16 12 23 17 23 7" />
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                      </svg>
                    </div>
                  )}
                  <div style={{
                    padding: '12px',
                    background: '#111',
                    borderTop: '1px solid #333'
                  }}>
                    <p style={{
                      margin: 0,
                      color: '#ccc',
                      fontSize: '14px',
                      fontWeight: 500,
                      lineHeight: 1.4
                    }}>
                      {video.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <img
              src={items[0]?.url}
              alt={items[0]?.caption || `Media ${current + 1}`}
              className="media-popup-image"
            />
          )}
        </div>
      </div>
    </div>
  );
}
