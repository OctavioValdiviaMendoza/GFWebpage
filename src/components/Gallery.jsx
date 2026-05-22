import { useState, useRef, useEffect } from "react";
import PhotoSlide from "./PhotoSlide";
import "../styles/gallery.css";

export default function Gallery({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const containerRef = useRef(null);

  // Minimum distance for a swipe to register (in pixels)
  const minSwipeDistance = 50;

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? items.length - 1 : prevIndex - 1,
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === items.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Keyboard navigation (DISABLED)
  useEffect(() => {
    // Keyboard navigation disabled - only arrow buttons allowed
    return () => {};
  }, []);

  return (
    <div className="gallery-container" ref={containerRef}>
      <div className="gallery-content">
        <div className="carousel-wrapper">
          <PhotoSlide item={items[currentIndex]} />
        </div>
      </div>

      <div className="gallery-indicators">
        {items.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="controls-section">
        <button
          className="nav-button nav-button-left"
          onClick={goToPrevious}
          aria-label="Previous slide"
        >
          ❮
        </button>

        <div className="slide-counter">
          {currentIndex + 1} / {items.length}
        </div>

        <button
          className="nav-button nav-button-right"
          onClick={goToNext}
          aria-label="Next slide"
        >
          ❯
        </button>
      </div>
    </div>
  );
}
