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
export function MediaPopup({ items = [], initialIndex = 0, onClose, getYouTubeId }) {
  const [current, setCurrent] = useState(initialIndex);

  const total = items.length;
  const item = items[current];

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

  if (!item) return null;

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
    <div className="media-popup-overlay" onClick={onClose} onKeyDown={(e) => {
      // Prevent tab navigation and other keyboard shortcuts that might navigate away
      if (e.key === 'Tab') {
        e.preventDefault();
        e.stopPropagation();
      }
    }}>
      {/* Modal */}
      <div className="media-popup-modal" onClick={e => e.stopPropagation()} onKeyDown={(e) => {
        // Prevent tab navigation within modal
        if (e.key === 'Tab') {
          e.preventDefault();
          e.stopPropagation();
        }
      }}>

        

        {/* Counter */}
        <div className="media-popup-counter">
          {current + 1} / {total}
        </div>

        {/* LEFT arrow */}
        {total > 1 && (
          <button className="media-popup-nav media-popup-nav--left" onClick={prev}>
            <ChevronLeft size={32} />
          </button>
        )}

        {/* Content */}
        <div className="media-popup-content">
          {item.type === "video" ? (
            <div 
              style={{ width: '100%', height: '100%', position: 'relative' }}
              onClick={(e) => e.stopPropagation()}
            >
              <YouTube
                key={`${current}-${getYouTubeId(item.url)}`}
                videoId={getYouTubeId(item.url)}
                opts={youtubeOpts}
                className="media-popup-youtube"
                onReady={(event) => {
                  // Video is ready, ensure fast playback
                  const player = event.target;
                  player.setVolume(0); // Keep muted for faster loading
                  player.playVideo(); // Start playback immediately
                  
                  const iframe = event.target.getIframe();
                  if (iframe) {
                    // Prevent YouTube from opening external links
                    iframe.addEventListener('load', () => {
                      try {
                        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                        if (iframeDoc) {
                          // Prevent clicks on external links
                          const links = iframeDoc.querySelectorAll('a');
                          links.forEach(link => {
                            link.addEventListener('click', (e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              return false;
                            });
                          });
                        }
                      } catch (e) {
                        // Cross-origin iframe access is restricted, but we've done our best
                      }
                    });
                  }
                }}
                onStateChange={(event) => {
                  // Handle player state changes to prevent unwanted navigation
                  const player = event.target;
                  const state = event.data;
                  
                  // Prevent navigation when video ends or is stopped
                  if (state === window.YT.PlayerState.ENDED || state === window.YT.PlayerState.PAUSED) {
                    // Keep player in current state, don't navigate
                    event.target.stopVideo();
                  }
                }}
              />
            </div>
          ) : (
            <img
              src={item.url}
              alt={item.caption || `Media ${current + 1}`}
              className="media-popup-image"
            />
          )}
        </div>

        {/* RIGHT arrow */}
        {total > 1 && (
          <button className="media-popup-nav media-popup-nav--right" onClick={next}>
            <ChevronRight size={32} />
          </button>
        )}

        {/* Dot indicators */}
        {/* {total > 1 && total <= 20 && (
          <div className="media-popup-dots">
            {items.map((_, i) => (
              <button
                key={i}
                className={`media-popup-dot ${i === current ? "active" : ""}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        )} */}

        {/* Caption */}
        {/* {item.caption && (
          <div className="media-popup-caption">{item.caption}</div>
        )} */}
      </div>
      {/* Close */}
        <button className="media-popup-close" onClick={onClose}>
          <X size={28} />
        </button>
    </div>
  );
}
