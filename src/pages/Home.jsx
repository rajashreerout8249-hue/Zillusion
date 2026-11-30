import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ServicesSection from '../components/ServicesSection';
import TestimonialSection from '../components/TestimonialSection';
import ContactSection from '../components/ContactSection';

const heroSlides = [
  {
    id: 0,
    bg: '/images/3.jpg',
    testiQuote: 'We blend creativity and eco-consciousness to reshape modern living. A passion for sustainable design, we craft functional aesthetically.',
    testiAuthor: 'Danish Ahmed',
    testiRole: 'Contented client',
    testiImg: '/images/unnamed.png',
    slug: 'Residental Interior Design',
    title: 'Transforming Houses into Dream Homes',
    verticalText: 'Zilusion Design',
  },
  {
    id: 1,
    bg: '/images/2.jpg',
    testiQuote: "Excellent work and teamwork. I'm glad and thankful. Kudos to Zilusion Design for their outstanding performance and dedication.",
    testiAuthor: 'mehboob inamdar',
    testiRole: 'client satisfied',
    testiImg: '/images/WhatsApp-Image-2024-06-27-at-12-02-55_cd55359b.jpg',
    slug: 'commercial Interior Design',
    title: 'Innovative Interiors for Dynamic Businesses',
    verticalText: 'Zilusion Design From India',
  },
  {
    id: 2,
    bg: '/images/1.jpg',
    testiQuote: 'Exceptional work by Zilusion Design! Their innovative approach and seamless teamwork have impressed us greatly. Looking forward to our upcoming meeting. Keep up the outstanding effort!',
    testiAuthor: 'Amir Saddam',
    testiRole: 'Happy Client',
    testiImg: '/images/images.jpeg',
    slug: 'Clinics and Hospitals Interior Design',
    title: 'Where Wellness Meets Design',
    verticalText: 'Zilusion Design in India',
  },
];

const faqs = [
  {
    id: 0,
    question: 'How we can contact with Zilusion?',
    answer: (
      <>
        You can connect with Zilusion via a call at +91-9890129983 or email them at{' '}
        <a href="mailto:zilusiondesign@gmail.com" className="text-warning">
          zilusiondesign@gmail.com .
        </a>
      </>
    ),
  },
  {
    id: 1,
    question: 'Does Zilusion Design handle residential projects only?',
    answer: 'No, we handle both residential and commercial projects, providing customized design solutions for diverse client requirements.',
  },
  {
    id: 2,
    question: 'What is the safe payment method?',
    answer: 'Payment terms are tailored to each project and outlined clearly in our contract agreement to ensure transparency and mutual understanding.',
  },
  {
    id: 3,
    question: 'How does Zilusion Design prioritize sustainability in projects?',
    answer: 'Zilusion Design prioritizes sustainable design practices, integrating eco-friendly materials and energy-efficient solutions where possible.',
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [projectCount, setProjectCount] = useState(250);
  const [hasProjectCounted, setHasProjectCounted] = useState(false);
  const projectRef = useRef(null);
  const heroTimerRef = useRef(null);

  // Auto-play hero slider
  const startTimer = () => {
    if (heroTimerRef.current) clearInterval(heroTimerRef.current);
    heroTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (heroTimerRef.current) clearInterval(heroTimerRef.current);
    };
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    startTimer();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    startTimer();
  };

  // 250+ project count observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasProjectCounted) {
          setHasProjectCounted(true);
          const duration = 1200;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            setProjectCount(Math.floor(p * 250));
            if (p < 1) requestAnimationFrame(step);
            else setProjectCount(250);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 }
    );

    if (projectRef.current) observer.observe(projectRef.current);
    return () => observer.disconnect();
  }, [hasProjectCounted]);

  return (
    <main className="bg-pattern">
      <div className="elementor elementor-275">
        {/* ================= HERO SLIDER SECTION ================= */}
        <section className="elementor-section elementor-top-section elementor-element elementor-element-461461b elementor-section-full_width">
          <div className="elementor-container elementor-column-gap-no">
            <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-dc91f65">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="elementor-element elementor-element-1116521 elementor-widget elementor-widget-archid-slider">
                  <div className="elementor-widget-container">
                    <section id="ar-slider-2" className="ar-slider-section-2">
                      <div
                        className="ar-slider-main-2 position-relative"
                        onMouseEnter={() => clearInterval(heroTimerRef.current)}
                        onMouseLeave={startTimer}
                      >
                        <div className="swiper-wrapper">
                          {heroSlides.map((slide, idx) => (
                            <div
                              key={slide.id}
                              className={`swiper-slide ${idx === currentSlide ? 'swiper-slide-active' : ''}`}
                              style={{
                                display: idx === currentSlide ? 'block' : 'none',
                                opacity: idx === currentSlide ? 1 : 0,
                                transition: 'opacity 0.8s ease-in-out',
                              }}
                            >
                              <div className="ar-main-slider-item-area-2 position-relative">
                                <div className="ar-main-slider-item-2 position-relative">
                                  <div className="background_overlay"></div>
                                  <div className="ar-main-slider-img position-absolute">
                                    <img src={slide.bg} alt={slide.title} />
                                  </div>

                                  <div className="ar-main-slider-text headline pera-content d-flex">
                                    {/* LEFT TESTIMONIAL BOX */}
                                    <div className="ar-main-slider-testimonial">
                                      <div className="testi-text">{slide.testiQuote}</div>
                                      <div className="testi-author d-flex align-items-center">
                                        <div className="inner-img">
                                          <img src={slide.testiImg} alt={slide.testiAuthor} />
                                        </div>
                                        <div className="inner-text">
                                          <h3>{slide.testiAuthor}</h3>
                                          <span>{slide.testiRole}</span>
                                        </div>
                                      </div>
                                    </div>

                                    {/* RIGHT SLIDE COPY */}
                                    <div className="ar-main-slide-text-area">
                                      <div className="slider-slug text-uppercase position-relative">
                                        <div className="subtitle-shape position-absolute">
                                          <svg width="105" height="85" viewBox="0 0 87 66" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M84 3H29C14.6406 3 3 14.6406 3 29V63" stroke="white" />
                                            <circle cx="84" cy="3" r="3" fill="white" />
                                            <circle cx="3" cy="63" r="3" fill="white" />
                                          </svg>
                                        </div>
                                        {slide.slug}
                                      </div>
                                      <h1>{slide.title}</h1>
                                      <div className="slider-btn">
                                        <Link className="d-flex align-items-center" to="/about">
                                          <div className="inner-icon d-flex justify-content-center align-items-center">
                                            <i className="far fa-long-arrow-right"></i>
                                          </div>
                                          <div className="inner-text">Let’s go about us page</div>
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="ar-sldier-bottom-text headline pera-content">
                                  <h3>
                                    We champion <i className="far fa-long-arrow-right"></i> creativity
                                  </h3>
                                  <p>We specialise in architectural visualisation, animation and interactive.</p>
                                </div>

                                <div className="ar-slider-circle position-absolute">
                                  <img src="/images/Untitled-design-6-e1719562211804.png" alt="" />
                                </div>

                                <div className="ar-slider-vertical-text text-uppercase">{slide.verticalText}</div>

                                <div className="ar-slider-service-btn">
                                  <Link to="/contact">
                                    <i className="far fa-long-arrow-right"></i> Book Appointment
                                  </Link>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* SLIDER CONTROLS */}
                        <div className="ar-main-dot-2 d-flex justify-content-center">
                          <div
                            className="ar-progress-fill"
                            style={{
                              width: `${((currentSlide + 1) / heroSlides.length) * 100}%`,
                              height: '3px',
                              background: 'var(--ar-base-color-2)',
                              transition: 'width 0.4s ease',
                            }}
                          ></div>
                        </div>

                        <div className="ar-slider-arrow d-flex">
                          <button
                            type="button"
                            className="ar-main-arrow-left d-flex justify-content-center align-items-center border-0"
                            onClick={prevSlide}
                            aria-label="Previous Slide"
                          >
                            <i className="far fa-long-arrow-left"></i>
                          </button>
                          <button
                            type="button"
                            className="ar-main-arrow-right d-flex justify-content-center align-items-center border-0"
                            onClick={nextSlide}
                            aria-label="Next Slide"
                          >
                            <i className="far fa-long-arrow-right"></i>
                          </button>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section className="elementor-section elementor-top-section elementor-element elementor-element-2c0f753 elementor-section-boxed" id="about-section">
          <div className="elementor-background-overlay"></div>
          <div className="elementor-container elementor-column-gap-default">
            {/* Left Image Col */}
            <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-03a5d71">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="elementor-element elementor-element-7ca4744 elementor-widget elementor-widget-archid-about-img">
                  <div className="elementor-widget-container">
                    <div className="ar-about-img-2 position-relative wow fadeInLeft" data-wow-delay="400ms" data-wow-duration="1000ms">
                      <div className="about-img">
                        <img className="img_parallax" src="/images/Untitled-design-9.png" alt="Zilusion About" />
                      </div>
                      <div
                        className="about-exp headline text-uppercase position-absolute"
                        style={{ backgroundImage: 'url(/images/exp1.jpg)', backgroundSize: 'cover' }}
                      >
                        <img src="/images/Untitled-design-8-1.png" alt="Experience" />
                        <span>year experience</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text Col */}
            <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-11709b6">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="elementor-element elementor-element-ccdcc44 elementor-widget elementor-widget-archid-section-heading">
                  <div className="elementor-widget-container">
                    <div className="ar-section-title-2 headline pera-content prthalign">
                      <div className="subtitle position-relative text-uppercase wow fadeInRight" data-wow-delay="400ms" data-wow-duration="1200ms">
                        <div className="subtitle-shape position-absolute">
                          <svg width="87" height="66" viewBox="0 0 87 66" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M84 3H29C14.6406 3 3 14.6406 3 29V63" stroke="white" />
                            <circle cx="84" cy="3" r="3" fill="white" />
                            <circle cx="3" cy="63" r="3" fill="white" />
                          </svg>
                        </div>
                        About
                      </div>
                      <h2 className="sec_title tx-split-text split-in-up">
                        Transforming Spaces into Experiences: The Zilusion Promise
                      </h2>
                      <p>
                        At Zilusion, we remodel spaces with progressive layout and correct attention to element. Our expert group creates stunning, purposeful interiors tailored to your specific fashion and needs. Elevate your area with Zilusion.
                      </p>
                    </div>
                  </div>
                </div>

                <section className="elementor-section elementor-inner-section elementor-element elementor-element-88950ca elementor-section-full_width">
                  <div className="elementor-container elementor-column-gap-no">
                    <div className="elementor-column elementor-col-100 elementor-inner-column elementor-element elementor-element-24156b4">
                      <div className="elementor-widget-wrap elementor-element-populated d-flex align-items-center flex-wrap gap-4">
                        <div className="elementor-element elementor-element-827ab75 elementor-widget__width-auto elementor-widget elementor-widget-archid-btn">
                          <div className="elementor-widget-container">
                            <div className="ar-btn-2 btnalign">
                              <Link to="/about">
                                <span className="tx-btn-anim">About Us </span>
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="elementor-element elementor-element-2a90836 elementor-widget__width-auto elementor-widget elementor-widget-archid-phone-info">
                          <div className="elementor-widget-container">
                            <div className="ar-about-cta-2">
                              <div className="about-cta headline d-flex align-items-center">
                                <div className="cta-icon d-flex justify-content-center align-items-center">
                                  <i aria-hidden="true" className="fas fa-phone-alt"></i>
                                </div>
                                <div className="cta-text">
                                  <span>Have any question?</span>
                                  <h3>+91-9890129983</h3>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES SECTION ================= */}
        <section className="elementor-section elementor-top-section elementor-element elementor-element-5db9fa5 elementor-section-full_width" id="services">
          <div className="elementor-container elementor-column-gap-no">
            <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-a5de068">
              <div className="elementor-widget-wrap elementor-element-populated">
                <ServicesSection />
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ & 3-STEP TIMELINE SECTION ================= */}
        <section className="elementor-section elementor-top-section elementor-element elementor-element-9c5a973 elementor-section-boxed">
          <div className="elementor-container elementor-column-gap-default">
            {/* Left FAQ Col */}
            <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-9fefd54">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="elementor-element elementor-element-627476b elementor-widget elementor-widget-archid-section-heading">
                  <div className="elementor-widget-container">
                    <div className="ar-section-title-2 headline pera-content prthalign">
                      <div className="subtitle position-relative text-uppercase wow fadeInRight" data-wow-delay="400ms" data-wow-duration="1200ms">
                        <div className="subtitle-shape position-absolute">
                          <svg width="87" height="66" viewBox="0 0 87 66" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M84 3H29C14.6406 3 3 14.6406 3 29V63" stroke="white" />
                            <circle cx="84" cy="3" r="3" fill="white" />
                            <circle cx="3" cy="63" r="3" fill="white" />
                          </svg>
                        </div>
                        Frequently Ask Question
                      </div>
                      <h2 className="sec_title tx-split-text split-in-up">Very easy to reach our connection!</h2>
                      <p>
                        Our practice is focused mainly on High-end residential work, but we have gathered tons of commercial experience.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="elementor-element elementor-element-e56940b elementor-widget elementor-widget-archid-acoordion">
                  <div className="elementor-widget-container">
                    <div className="ar-faq-content">
                      <div className="accordion wow fadeInUp" data-wow-delay="600ms" data-wow-duration="1000ms" id="accordionExample_5197">
                        {faqs.map((faq) => {
                          const isOpen = openFaq === faq.id;
                          return (
                            <div key={faq.id} className="accordion-item">
                              <h2 className="accordion-header">
                                <button
                                  className={`accordion-button ${isOpen ? '' : 'collapsed'}`}
                                  type="button"
                                  onClick={() => setOpenFaq(isOpen ? -1 : faq.id)}
                                >
                                  <span>{faq.question}</span>
                                  <span className="faq-toggle-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                                </button>
                              </h2>
                              <div className={`accordion-collapse collapse ${isOpen ? 'show' : ''}`}>
                                <div className="accordion-body">
                                  <div className="bi-faq-text">
                                    <p>{faq.answer}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 3-Step Timeline Col */}
            <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-0fbd0e3">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="elementor-element elementor-element-bb1f93c elementor-widget elementor-widget-archid-timeline">
                  <div className="elementor-widget-container">
                    <div className="ar-step-content-2">
                      <div className="ar-step-item-2 active d-flex wow fadeInUp" data-wow-delay="400ms" data-wow-duration="1000ms">
                        <div className="step-serial d-flex align-items-center justify-content-center">
                          <span>01</span>
                        </div>
                        <div className="step-text headline pera-content">
                          <h3>Step 1</h3>
                          <p>Write us a message or set up a call </p>
                        </div>
                      </div>

                      <div className="ar-step-item-2 d-flex wow fadeInUp" data-wow-delay="500ms" data-wow-duration="1000ms">
                        <div className="step-serial d-flex align-items-center justify-content-center">
                          <span>02</span>
                        </div>
                        <div className="step-text headline pera-content">
                          <h3>Step 2</h3>
                          <p>We get to know your project (kinda like a first date, but metaphorical)</p>
                        </div>
                      </div>

                      <div className="ar-step-item-2 d-flex wow fadeInUp" data-wow-delay="600ms" data-wow-duration="1000ms">
                        <div className="step-serial d-flex align-items-center justify-content-center">
                          <span>03</span>
                        </div>
                        <div className="step-text headline pera-content">
                          <h3>Step 3</h3>
                          <p>Development proposal</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= COMPLETED PROJECTS BANNER ================= */}
        <section className="elementor-section elementor-top-section elementor-element elementor-element-fa2aa01 elementor-section-full_width" ref={projectRef}>
          <div className="elementor-container elementor-column-gap-no" style={{ width: '100%', maxWidth: '100%' }}>
            <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-114f582" style={{ width: '100%' }}>
              <div className="elementor-widget-wrap elementor-element-populated" style={{ width: '100%' }}>
                <section className="elementor-section elementor-inner-section elementor-element elementor-element-d386295 elementor-section-boxed">
                  <div className="ar-projects-header-row">
                    {/* Left: Heading with curved bracket */}
                    <div className="ar-projects-title-box">
                      <div className="ar-section-title-2 headline pera-content" style={{ position: 'relative', paddingLeft: '15px' }}>
                        <div className="subtitle position-relative text-uppercase" style={{ paddingLeft: '65px', color: '#f99b36' }}>
                          <div className="subtitle-shape position-absolute" style={{ top: '6px', left: '-15px' }}>
                            <svg width="87" height="66" viewBox="0 0 87 66" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
                              <path d="M84 3H29C14.6406 3 3 14.6406 3 29V63" stroke="#f99b36" strokeWidth="1.5" />
                              <circle cx="84" cy="3" r="3" fill="#f99b36" />
                              <circle cx="3" cy="63" r="3" fill="#f99b36" />
                            </svg>
                          </div>
                          • PROJECTS
                        </div>
                        <h2 className="sec_title" style={{ color: '#fff', fontSize: '48px', fontWeight: 700, margin: '10px 0 0' }}>Some of our projects</h2>
                      </div>
                    </div>

                    {/* Right: Counter 250 with orange underline bar */}
                    <div className="ar-projects-counter-box">
                      <div className="ar-project-count-wrapper">
                        <h3 className="ar-project-big-num">{projectCount}</h3>
                        <div className="ar-project-underline" style={{ display: 'block', width: '80px', height: '5px', backgroundColor: '#f99b36', margin: '4px 0 10px 0', borderRadius: '2px' }}></div>
                        <p className="ar-project-subtext">
                          Completed Projects.{' '}
                          <Link to="/portfolios" className="ar-project-link">
                            Explore all projects <i className="far fa-angle-right"></i>
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS & STATS (FULL WIDTH) ================= */}
        <section className="elementor-section elementor-top-section elementor-element elementor-element-c03224d elementor-section-full_width" style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
          <div className="elementor-container elementor-column-gap-no" style={{ width: '100%', maxWidth: '100%' }}>
            <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-0eb9612" style={{ width: '100%' }}>
              <div className="elementor-widget-wrap elementor-element-populated" style={{ width: '100%' }}>
                <TestimonialSection />
              </div>
            </div>
          </div>
        </section>

        {/* ================= SHOP / APPOINTMENT BANNER ================= */}
        <section className="elementor-section elementor-top-section elementor-element elementor-element-be4c35f elementor-section-boxed">
          <div className="elementor-container elementor-column-gap-default">
            <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-0aabb86">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="elementor-element elementor-element-1485793 elementor-widget elementor-widget-archid-shop-banner">
                  <div className="elementor-widget-container">
                    <div className="ar-shop-cta-content position-relative">
                      <div className="shop-cta-deco position-absolute">
                        <img src="/images/woo-bg.png" alt="" />
                      </div>
                      <div className="shop-cta-img_1 position-absolute">
                        <div className="inner-img">
                          <img src="/images/Untitled-design-3-1.png" alt="" />
                        </div>
                      </div>
                      <div className="shop-cta-img_2 position-absolute">
                        <div className="inner-img">
                          <img src="/images/Untitled-design-4-1.png" alt="" />
                        </div>
                      </div>
                      <div className="ar-shop-cta-text text-center headline">
                        <div className="shop-cta-circle">
                          <img src="/images/Untitled-design-6-e1719562211804.png" alt="" />
                        </div>
                        <h3>
                          Explore <span> Interior design </span> solutions
                        </h3>
                        <div className="ar-btn-2">
                          <Link to="/contact">Book Appointment </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================= CONTACT SECTION ================= */}
      <div className="elementor elementor-604">
        <ContactSection />
      </div>
    </main>
  );
}
