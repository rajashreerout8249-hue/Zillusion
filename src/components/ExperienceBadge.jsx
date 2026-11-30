import React, { useState, useEffect, useRef } from 'react';

export default function ExperienceBadge() {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const badgeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const target = 15;
          const duration = 1600; // 1.6s smooth easing count up
          const startTime = performance.now();

          const updateCount = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic curve for natural deceleration
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(easeOut * target);
            setCount(current);

            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(updateCount);
        }
      },
      { threshold: 0.3 }
    );

    if (badgeRef.current) {
      observer.observe(badgeRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <div
      ref={badgeRef}
      className={`about-exp headline text-uppercase position-absolute ${
        hasAnimated ? 'exp-badge-active' : ''
      }`}
      style={{ backgroundImage: 'url(/images/exp1.jpg)', backgroundSize: 'cover' }}
    >
      <div className="exp-num-wrapper">
        <h3 className="exp-num">{count}</h3>
        <span className="exp-plus">+</span>
      </div>
      <span>Years of Experience</span>
    </div>
  );
}
