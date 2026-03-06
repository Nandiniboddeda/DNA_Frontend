import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import YouTube from "react-youtube";
import { MdHourglassEmpty } from "react-icons/md";

export function DesktopVideoCarousel({ videos, getYouTubeId, onReady, onVideoClick }) {
  const VISIBLE = 3;

  if (!videos || videos.length === 0) {
    return (
      <div className="no-data-found">
        <div className="no-data-icon"><MdHourglassEmpty size={64} /></div>
        <h2>No Data Found</h2>
      </div>
    );
  }

  // Split into rows of 8 max per row
  const ROW_SIZE = 8;
  const rows = [];
  for (let i = 0; i < videos.length; i += ROW_SIZE) {
    rows.push({ videos: videos.slice(i, i + ROW_SIZE), startIndex: i });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {rows.map((rowVideos, rowIdx) => (
        <VideoCarouselRow
          key={rowIdx}
          videos={rowVideos.videos}
          rowStartIndex={rowVideos.startIndex}
          getYouTubeId={getYouTubeId}
          onReady={onReady}
          visible={VISIBLE}
          onVideoClick={onVideoClick}
        />
      ))}
    </div>
  );
}

function VideoCarouselRow({ videos, rowStartIndex, getYouTubeId, onReady, visible = 3, onVideoClick }) {
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, videos.length - visible);
  const canPrev = index > 0;
  const canNext = index < maxIndex;

  const prev = () => setIndex(i => Math.max(0, i - 1));
  const next = () => setIndex(i => Math.min(maxIndex, i + 1));

  const totalPages = Math.ceil(videos.length / visible);
  const currentPage = Math.floor(index / visible);

  return (
    <div className="video-carousel-row">
      <div className="video-carousel-track-wrapper">
        <div
          className="video-carousel-track"
          style={{ transform: `translateX(calc(-${index} * (33.333% + 4px)))` }}
        >
          {videos.map((video, i) => {
            const globalIndex = rowStartIndex + i;
            return (
              <div
                key={video.id || i}
                className="video-carousel-item"
                style={{ cursor: "pointer", position: "relative" }}
              >
                {/* Clickable overlay — sits on top of the YouTube embed */}
                <div
                  className="video-carousel-click-overlay"
                  onClick={() => onVideoClick && onVideoClick(globalIndex)}
                  title="Click to open"
                />
                <YouTube
                  videoId={getYouTubeId(video?.url)}
                  opts={{ width: '100%', height: '100%' ,playerVars: {
                  autoplay: 0,
                  controls: 1,
                  rel: 0,              // prevent unrelated suggested videos
                  modestbranding: 1,   // hide YouTube logo
                  showinfo: 0,
                  iv_load_policy: 3,
                  fs: 1
                }}}
                  onReady={onReady}
                  className="youtube-container"
                />
              </div>
            );
          })}
        </div>
            
      </div>
      {/* LEFT nav */}
      <button
        className={`video-carousel-dot left ${currentPage === 0 ? "active" : ""}`}
        onClick={() => setIndex(0)}
        disabled={index === 0}
      >
        <ChevronLeft />
      </button>

      {/* RIGHT nav */}
      <button
        className={`video-carousel-dot right ${currentPage === totalPages - 1 ? "active" : ""}`}
        onClick={() => setIndex(prev => Math.min(maxIndex, prev + visible))}
        disabled={index >= maxIndex}
      >
        <ChevronRight />
      </button>
    
    </div>
  );
}