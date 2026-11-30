import React, { useState, useEffect } from 'react';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <a
        className="message-float"
        href="#contact"
        aria-label="Send us a message"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      >
        <i className="far fa-comment-dots" aria-hidden="true"></i>
      </a>

      {showTop && (
        <div
          className="scrollup"
          onClick={scrollToTop}
          aria-label="Back to top"
          style={{
            display: 'block',
            cursor: 'pointer',
            textAlign: 'center',
            lineHeight: '55px',
            zIndex: 9998,
          }}
        >
          <i className="fas fa-chevron-up"></i>
        </div>
      )}
    </>
  );
}
