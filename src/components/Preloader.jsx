import React, { useState, useEffect } from 'react';

export default function Preloader() {
  const [loaded, setLoaded] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    document.body.classList.add('preloading');

    // Display the 3D rotating brand wave animation before triggering curtain wipe
    const timer1 = setTimeout(() => {
      setLoaded(true);
    }, 1300);

    // Remove preloader after curtain wipe finishes
    const timer2 = setTimeout(() => {
      setRemoved(true);
      document.body.classList.remove('preloading');
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      document.body.classList.remove('preloading');
    };
  }, []);

  const handleSkip = () => {
    setLoaded(true);
    setTimeout(() => {
      setRemoved(true);
      document.body.classList.remove('preloading');
    }, 400);
  };

  if (removed) return null;

  // Exact 190 vertical slices matching 190px width of Zilusion logo from original site
  const brandSlices = Array.from({ length: 190 }, (_, i) => ({
    id: i,
    left: i,
    bgPos: `-${i}px 0px`,
    delay: i * 4,
  }));

  return (
    <>
      <svg className="sl-pl-icon-effect" style={{ display: 'none' }}>
        <filter x="-50%" y="-50%" width="200%" height="200%" id="sl-pl-svg-filter1" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1 0 " />
          <feGaussianBlur stdDeviation="1" />
          <feMerge>
            <feMergeNode />
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </svg>

      <div
        id="sl-preloader"
        className={loaded ? 'sl-pl-loaded' : ''}
        onClick={handleSkip}
        title="Click anywhere to skip"
      >
        {/* 10 vertical curtain columns with staggered shutter wipe exit */}
        <div className="sl-pl-bg sl-pl-bg-linear-right">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>

        {/* Skip / close button */}
        <div id="sl-pl-close-button" onClick={handleSkip}>
          <svg className="sl-pl-close-icon" viewBox="0 0 50 50">
            <path d="M10 7A3 3 0 0 0 7.879 7.879 3 3 0 0 0 7.879 12.12L20.76 25 7.879 37.88A3 3 0 0 0 7.879 42.12 3 3 0 0 0 12.12 42.12L25 29.24 37.88 42.12A3 3 0 0 0 42.12 42.12 3 3 0 0 0 42.12 37.88L29.24 25 42.12 12.12A3 3 0 0 0 42.12 7.879 3 3 0 0 0 37.88 7.879L25 20.76 12.12 7.879A3 3 0 0 0 10 7Z" />
          </svg>
        </div>

        {/* Center 3D wrest-X rotating brand logo */}
        <div className="sl-pl-spin-container">
          <div className="sl-pl-brand-container">
            <div
              id="sl-pl-brand-parent"
              className="sl-pl-brand"
              style={{
                width: '190px',
                height: '76px',
                aspectRatio: '190 / 76',
                maxWidth: '190px',
                position: 'relative',
                display: 'inline-block',
              }}
            >
              {brandSlices.map((part) => (
                <div
                  key={part.id}
                  className="sl-pl-brand-part sl-pl-brand-wrest-X"
                  style={{
                    position: 'absolute',
                    backgroundPosition: part.bgPos,
                    backgroundSize: '190px 76px',
                    top: '0px',
                    left: `${part.left}px`,
                    width: '2px',
                    height: '100%',
                    animationDelay: `${part.delay}ms`,
                    WebkitAnimationDelay: `${part.delay}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
