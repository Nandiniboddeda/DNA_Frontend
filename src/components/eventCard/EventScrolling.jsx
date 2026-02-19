// EventCarousel.jsx
import React, { useRef, useState, useEffect } from 'react';
import EventCard from './EventCard';
import './EventScrolling.css'

export default function EventCarousel({ events, autoScrollInterval = 3000 }) {
  const carouselRef = useRef(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll position to show/hide navigation buttons
  const checkScrollPosition = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  // Auto scroll functionality
  useEffect(() => {
    if (!isAutoScrolling || !carouselRef.current) return;

    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        
        // If reached the end, scroll back to start
        if (scrollLeft >= scrollWidth - clientWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Scroll by one card width (370px = 350px card + 20px gap)
          carouselRef.current.scrollBy({ left: 370, behavior: 'smooth' });
        }
      }
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [isAutoScrolling, autoScrollInterval]);

  // Manual scroll functions
  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -370, behavior: 'smooth' });
      setIsAutoScrolling(false);
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 370, behavior: 'smooth' });
      setIsAutoScrolling(false);
    }
  };

  // Toggle auto-scroll
  const toggleAutoScroll = () => {
    setIsAutoScrolling(!isAutoScrolling);
  };

  // Update scroll position indicators
  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', checkScrollPosition);
      checkScrollPosition();
      
      return () => carousel.removeEventListener('scroll', checkScrollPosition);
    }
  }, []);

  // Pause auto-scroll on hover
  const handleMouseEnter = () => {
    if (isAutoScrolling) {
      setIsAutoScrolling(false);
    }
  };

  const handleMouseLeave = () => {
    // Optional: Resume auto-scroll when mouse leaves
    setIsAutoScrolling(true);
  };


  if((!events||events.length===0)){
      return (
        <div className='empty-div'>
          <span>There Are No Events</span>
        </div>
      )
  }
  return (
    <div className="carousel-container">

      <div className="carousel-wrapper">
        {canScrollLeft && (
          <button 
            className="carousel-nav carousel-nav-left"
            onClick={scrollLeft}
            aria-label="Scroll left"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="15 18 9 12 15 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}

        <div 
          className="carousel-track"
          ref={carouselRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {events.map((event, index) => (
            <div key={index} className="carousel-item">
              <EventCard event={event} />
            </div>
          ))}
        </div>

        {canScrollRight && (
          <button 
            className="carousel-nav carousel-nav-right"
            onClick={scrollRight}
            aria-label="Scroll right"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="9 18 15 12 9 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>

      <div className="carousel-indicators">
        <span className="carousel-indicator-text">
          {isAutoScrolling ? 'Auto-scrolling...' : 'Manual mode'}
        </span>
      </div>
    </div>
  );
}