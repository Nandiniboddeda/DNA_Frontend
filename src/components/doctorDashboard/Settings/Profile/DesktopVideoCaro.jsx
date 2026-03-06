import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState,useEffect } from "react";
import YouTube from "react-youtube";

export function DesktopVideoCarousel({ videos, getYouTubeId, onReady }) {
  const VISIBLE = 4;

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
    rows.push(videos.slice(i, i + ROW_SIZE));
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {rows.map((rowVideos, rowIdx) => (
        <VideoCarouselRow
          key={rowIdx}
          videos={rowVideos}
          getYouTubeId={getYouTubeId}
          onReady={onReady}
          visible={VISIBLE}
        />
      ))}
    </div>
  );
}

function VideoCarouselRow({ videos, getYouTubeId, onReady, visible = 4 }) {
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, videos.length - visible);
  const canPrev = index > 0;
  const canNext = index < maxIndex;

  const prev = () => setIndex(i => Math.max(0, i - 1));
  const next = () => setIndex(i => Math.min(maxIndex, i + 1));

  // Dots: one per "page" of 4
  const totalPages = Math.ceil(videos.length / visible);
  const currentPage = Math.floor(index / visible);

  return (
    <div className="video-carousel-row">
      <div className="video-carousel-track-wrapper">
        <div
          className="video-carousel-track"
          style={{ transform: `translateX(calc(-${index} * (25% + 3px)))` }}
        >
          {videos.map((video, i) => (
            <div key={video.id || i} className="video-carousel-item">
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
          ))}
        </div>
            
      </div>
          <button
              className={`video-carousel-dot left ${0 === currentPage ? 'active' : ''}`}
              onClick={() => setIndex(0 * visible > maxIndex ? maxIndex : 0 * visible)}
          >
            <ChevronLeft />
          </button>
          <button
             className={`video-carousel-dot right ${1 === currentPage ? 'active' : ''}`}
              onClick={() => setIndex(1 * visible > maxIndex ? maxIndex : 1 * visible)}
          >
            <ChevronRight />
        </button>
      {videos.length > visible && (
        <>
          {/* <button
            className="video-carousel-btn video-carousel-btn-prev"
            onClick={prev}
            disabled={!canPrev}
            title="Previous"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            className="video-carousel-btn video-carousel-btn-next"
            onClick={next}
            disabled={!canNext}
            title="Next"
          >
            <ChevronRight size={22} />
          </button> */}

          <div className="video-carousel-dots">
            {/* {Array.from({ length: totalPages }).map((_, pi) => (
              <button
                key={pi}
                className={`video-carousel-dot ${pi === currentPage ? 'active' : ''}`}
                onClick={() => setIndex(pi * visible > maxIndex ? maxIndex : pi * visible)}
              />
            ))} */}
             
              
          </div>
        </>
      )}
    </div>
  );
}