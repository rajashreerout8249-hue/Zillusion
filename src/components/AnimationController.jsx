import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function AnimationController() {
  const { pathname } = useLocation();

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const observers = [];
    const cleanups = [];

    const observeElements = (selector, callback, options = {}) => {
      const elements = document.querySelectorAll(selector);

      if (!('IntersectionObserver' in window)) {
        elements.forEach(callback);
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            callback(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, options);

      elements.forEach((element) => observer.observe(element));
      observers.push(observer);
    };

    const initializeAnimations = () => {
      if (cancelled) return;

      // 1. Scroll animations for WOW elements
      observeElements(
        '.wow:not(.animated)',
        (element) => {
          const delay = element.getAttribute('data-wow-delay');
          const duration = element.getAttribute('data-wow-duration');

          if (delay) {
            element.style.animationDelay = delay;
          }

          if (duration) {
            element.style.animationDuration = duration;
          }

          element.style.visibility = 'visible';
          element.classList.add('animated');
        },
        {
          threshold: 0.05,
          rootMargin: '0px 0px 0px 0px',
        }
      );

      // 2. Subtitle shape animation
      observeElements(
        '.subtitle-shape:not(.active)',
        (element) => {
          element.classList.add('active');
        },
        { threshold: 0.1 }
      );

      // 3. Split heading text animation
      const headings = document.querySelectorAll('.tx-split-text');

      headings.forEach((heading) => {
        if (heading.dataset.splitProcessed === 'true') {
          return;
        }

        const originalText = heading.textContent.trim();

        if (!originalText) {
          heading.dataset.splitProcessed = 'true';
          heading.classList.add('split-active');
          return;
        }

        const words = originalText.split(/\s+/);
        let charIndex = 0;

        heading.innerHTML = words
          .map((word) => {
            const characters = Array.from(word)
              .map((character) => {
                const currentIndex = charIndex++;

                return (
                  `<span class="split-char" ` +
                  `style="--char-index:${currentIndex}">` +
                  `${character === '&' ? '&amp;' : character === '<' ? '&lt;' : character === '>' ? '&gt;' : character}` +
                  `</span>`
                );
              })
              .join('');

            charIndex++;

            return `<span class="split-word">${characters}</span>`;
          })
          .join(' ');

        heading.dataset.splitProcessed = 'true';
      });

      // Observe ALL headings, including headings processed earlier
      observeElements(
        '.tx-split-text:not(.split-active)',
        (heading) => {
          heading.classList.add('split-active');
        },
        {
          threshold: 0.05,
          rootMargin: '0px 0px 20px 0px',
        }
      );

      // Ensure headings visible in the first viewport activate immediately
      rafId = requestAnimationFrame(() => {
        if (cancelled) return;

        document.querySelectorAll('.tx-split-text').forEach((heading) => {
          const rect = heading.getBoundingClientRect();
          const visible =
            rect.width > 0 &&
            rect.height > 0 &&
            rect.top < window.innerHeight &&
            rect.bottom > 0;

          if (visible) {
            heading.classList.add('split-active');
          }
        });
      });

      // 4. Button letter animation on hover
      const buttons = document.querySelectorAll(
        '.ar-btn-2 a, .ar-btn-2 button'
      );

      buttons.forEach((button) => {
        if (button.dataset.btnAnimInit === 'true') return;

        button.dataset.btnAnimInit = 'true';

        const originalText = button.textContent.trim();
        let isAnimating = false;
        let animationTimers = [];

        const handleMouseEnter = () => {
          if (isAnimating || !originalText) return;

          isAnimating = true;

          animationTimers.forEach((timer) => clearTimeout(timer));
          animationTimers = [];

          button.innerHTML = originalText
            .split('')
            .map((character) => {
              if (character === ' ') return '&nbsp;';

              const span = document.createElement('span');
              span.className = 'letter';
              span.textContent = character;

              return span.outerHTML;
            })
            .join('');

          const letters = button.querySelectorAll('.letter');

          letters.forEach((letter, index) => {
            const timer = setTimeout(() => {
              letter.classList.add('ar-spin');
            }, index * 35);

            animationTimers.push(timer);
          });

          const finishTimer = setTimeout(() => {
            isAnimating = false;
          }, letters.length * 35 + 400);

          animationTimers.push(finishTimer);
        };

        button.addEventListener('mouseenter', handleMouseEnter);

        cleanups.push(() => {
          button.removeEventListener('mouseenter', handleMouseEnter);
          animationTimers.forEach((timer) => clearTimeout(timer));
        });
      });
    };

    // 5. Scroll zoom: banner images go from small to big while scrolling
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let zoomTicking = false;

    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

    const updateScrollZoom = () => {
      zoomTicking = false;
      const vh = window.innerHeight;

      // (a) Hero banner image: grows bigger as the page scrolls down
      document.querySelectorAll('.ar-main-slider-item-2 .ar-main-slider-img').forEach((el) => {
        const host = el.closest('.ar-main-slider-item-2');
        const h = host ? host.offsetHeight || vh : vh;
        const p = clamp(window.scrollY / h);
        el.style.scale = String(1 + p * 0.22);
      });

      // (b) Other banner images: small -> full size as they enter the screen
      document
        .querySelectorAll(
          '.about-img, .shop-cta-img_1 .inner-img, .shop-cta-img_2 .inner-img, .ar-breadcrumb-content, .testimonial-img'
        )
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.height === 0) return;
          // 0 when the top edge touches the bottom of the screen, 1 at 40% from top
          const p = clamp((vh - rect.top) / (vh * 0.6));
          el.style.scale = String(0.82 + p * 0.18);
        });
    };

    const onScrollZoom = () => {
      if (!zoomTicking) {
        zoomTicking = true;
        requestAnimationFrame(updateScrollZoom);
      }
    };

    if (!reduceMotion) {
      window.addEventListener('scroll', onScrollZoom, { passive: true });
      window.addEventListener('resize', onScrollZoom);
      // run once after the route has rendered
      const zoomInit = setTimeout(updateScrollZoom, 150);
      cleanups.push(() => {
        clearTimeout(zoomInit);
        window.removeEventListener('scroll', onScrollZoom);
        window.removeEventListener('resize', onScrollZoom);
      });
    }

    // Wait until React has rendered the current route
    rafId = requestAnimationFrame(() => {
      rafId = requestAnimationFrame(initializeAnimations);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);

      observers.forEach((observer) => observer.disconnect());
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}