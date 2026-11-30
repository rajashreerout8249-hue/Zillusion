import React, { useState, useEffect, useRef } from 'react';

const testimonials = [
  {
    id: 1,
    quote: `"Zilusion Design delivers excellence in every detail. Their innovative approach and seamless teamwork transformed our space beyond expectations. Highly recommended for their professionalism and stunning results!"`,
    name: 'Amir Saddam',
    role: '/ Area manager',
    img: '/images/Untitled-design-10.png',
    stars: 5,
  },
  {
    id: 2,
    quote: `"Zilusion Design has been instrumental in creating our dream space. Their dedication to quality and design finesse is unparalleled. We are thrilled with the results and would gladly recommend them for their exceptional service and expertise!"`,
    name: 'Alfiya Shaikh',
    role: '/ Influencer',
    img: '/images/1-1.png',
    stars: 5,
  },
  {
    id: 3,
    quote: `"Zilusion Design delivers top-notch interior work. They exceeded our expectations with their creativity and attention to detail. Highly recommended!"`,
    name: 'Nabila Khan',
    role: '/ Manager of BOLT',
    img: '/images/3.png',
    stars: 5,
  },
  {
    id: 4,
    quote: `"Zilusion Design surpassed our expectations with their exceptional interior work. Their team's creativity and attention to detail truly made our space come alive. We couldn't be happier with the results!"`,
    name: 'Omkar Khude',
    role: '/ Project Partner',
    img: '/images/4.png',
    stars: 5,
  },
];

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);
  const [counts, setCounts] = useState({ projects: 99, clients: 96, experience: 15 });
  const [hasCounted, setHasCounted] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const counterRef = useRef(null);
  const autoTimerRef = useRef(null);

  // Counter roll-up animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasCounted) {
          setHasCounted(true);
          const duration = 1400;
          const start = performance.now();

          const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const easeOut = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
            setCounts({
              projects: Math.floor(easeOut * 99),
              clients: Math.floor(easeOut * 96),
              experience: Math.floor(easeOut * 15),
            });
            if (p < 1) {
              requestAnimationFrame(step);
            } else {
              setCounts({ projects: 99, clients: 96, experience: 15 });
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    if (counterRef.current) observer.observe(counterRef.current);
    return () => observer.disconnect();
  }, [hasCounted]);

  // Smooth slide change
  const changeSlide = (newIndex) => {
    setIsFading(true);
    setTimeout(() => {
      setCurrent(newIndex);
      setIsFading(false);
    }, 220);
  };

  const nextSlide = () => changeSlide((current + 1) % testimonials.length);
  const prevSlide = () => changeSlide((current - 1 + testimonials.length) % testimonials.length);

  // Auto carousel rotation
  useEffect(() => {
    autoTimerRef.current = setInterval(() => {
      changeSlide((current + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(autoTimerRef.current);
  }, [current]);

  const activeTesti = testimonials[current];

  return (
    <section id="ar-scroll-testimonial" className="ar-scroll-testimonial-section full-width-testimonial">
      {/* 3 STATS COUNTERS ROW (99 Complete Projects — 96 Satisfied Clients — 15 Years of Experience) */}
      <div className="ar-testimonial-counter-wrapper" ref={counterRef}>
        <div className="ar-testimonial-counter-row">
          <div className="ar-counter-box d-flex align-items-center">
            <span className="ar-stat-num">{counts.projects}</span>
            <div className="counter-text">
              <p>
                Complete
                <br />
                Projects
              </p>
            </div>
          </div>

          <span className="ar-counter-separator">—</span>

          <div className="ar-counter-box d-flex align-items-center">
            <span className="ar-stat-num">{counts.clients}</span>
            <div className="counter-text">
              <p>
                Satisfied
                <br />
                Clients
              </p>
            </div>
          </div>

          <span className="ar-counter-separator">—</span>

          <div className="ar-counter-box d-flex align-items-center">
            <span className="ar-stat-num">{counts.experience}</span>
            <div className="counter-text">
              <p>
                Years of
                <br />
                Experience
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH TESTIMONIAL OUTER CONTAINER */}
      <div className="ar-testimonial-outer-box position-relative">
        <div className="ar-testimonial-inner-grid">
          {/* Top Left: Subtitle & Heading */}
          <div className="ar-testimonial-heading-col">
            <div className="ar-section-title-2 headline pera-content" style={{ position: 'relative', paddingLeft: '15px' }}>
              <div className="subtitle position-relative text-uppercase" style={{ paddingLeft: '65px', color: '#f99b36' }}>
                <div className="subtitle-shape position-absolute" style={{ top: '6px', left: '-15px' }}>
                  <svg width="87" height="66" viewBox="0 0 87 66" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
                    <path d="M84 3H29C14.6406 3 3 14.6406 3 29V63" stroke="#f99b36" strokeWidth="1.5" />
                    <circle cx="84" cy="3" r="3" fill="#f99b36" />
                    <circle cx="3" cy="63" r="3" fill="#f99b36" />
                  </svg>
                </div>
                • TESTIMONIAL
              </div>
              <h2 className="sec_title" style={{ color: '#fff', fontSize: '46px', fontWeight: 700, margin: '10px 0 0' }}>
                Best reviews from clients
              </h2>
            </div>
          </div>

          {/* Right: Review Card + 5 Stars */}
          <div className="ar-testimonial-card-col">
            <div
              className="ar-testimonial-review-card"
              style={{
                opacity: isFading ? 0 : 1,
                transform: isFading ? 'translateY(10px) scale(0.98)' : 'translateY(0) scale(1)',
                transition: 'all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
              }}
            >
              <div className="ar-testimonial-card-flex">
                {/* Left side: Orange 99 quote mark & circular client photo with orange ring */}
                <div className="ar-testimonial-avatar-side">
                  <span className="ar-testimonial-quote-icon">99</span>
                  <div className="ar-testimonial-avatar-ring">
                    <img
                      src={activeTesti.img}
                      alt={activeTesti.name}
                      className="ar-testimonial-avatar-img"
                    />
                  </div>
                </div>

                {/* Right side: Quote text & Author / Role */}
                <div className="ar-testimonial-content-side">
                  <p className="ar-testimonial-quote-p">{activeTesti.quote}</p>
                  <div className="ar-testimonial-author-meta">
                    <span className="ar-testimonial-author-name">{activeTesti.name}</span>
                    <span className="ar-testimonial-author-role">{activeTesti.role}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Stars under card, aligned right */}
            <div className="ar-testimonial-stars-wrap">
              {Array.from({ length: activeTesti.stars }).map((_, i) => (
                <span key={i} className="ar-star-glyph" style={{ color: '#f99b36', fontSize: '18px', margin: '0 2px' }}>
                  ★
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM NAVIGATION: Progress Bar on left, Arrows on right */}
        <div className="ar-testimonial-nav-bar">
          <div className="ar-testimonial-progressbar-track">
            <div
              className="ar-testimonial-progressbar-fill"
              style={{
                width: `${((current + 1) / testimonials.length) * 100}%`,
                transition: 'width 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
              }}
            ></div>
          </div>

          <div className="ar-testimonial-arrows-wrap">
            <button
              type="button"
              className="ar-testimonial-nav-arrow"
              onClick={prevSlide}
              aria-label="Previous Review"
              style={{ background: 'none', border: 'none', color: '#fff', fontSize: '18px', cursor: 'pointer', padding: '4px 8px' }}
            >
              <i className="far fa-long-arrow-left" aria-hidden="true"></i>
            </button>
            <span className="ar-testimonial-nav-divider" style={{ color: '#55585c', fontSize: '15px' }}>
              /
            </span>
            <button
              type="button"
              className="ar-testimonial-nav-arrow"
              onClick={nextSlide}
              aria-label="Next Review"
              style={{ background: 'none', border: 'none', color: '#fff', fontSize: '18px', cursor: 'pointer', padding: '4px 8px' }}
            >
              <i className="far fa-long-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
