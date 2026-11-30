import React from 'react';
import { Link } from 'react-router-dom';
import ServicesSection from '../components/ServicesSection';
import ContactSection from '../components/ContactSection';

export default function About() {
  return (
    <main className="bg-pattern">
      {/* BREADCRUMB HEADER */}
      <section id="ar-breadcrumb" className="ar-breadcrumb-section">
        <div
          className="ar-breadcrumb-content position-relative text-center headline ul-li"
          style={{ backgroundImage: 'url(/images/bread-bg.jpg)', backgroundSize: 'cover' }}
        >
          <div className="background_overlay"></div>
          <h2>About Us</h2>
          <div className="ar-breadcrumb-item">
            <ul className="text-uppercase">
              <li>
                <Link to="/">Home &nbsp;</Link>
              </li>
              <li>About Us</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ABOUT CONTENT SECTION */}
      <section className="inner-section-padding py-5">
        <div className="container my-5">
          <div className="row align-items-center g-5">
            {/* Left Image */}
            <div className="col-lg-6 col-12">
              <div className="ar-about-img-2 position-relative wow fadeInLeft" data-wow-delay="400ms" data-wow-duration="1000ms">
                <div className="about-img">
                  <img className="img_parallax" src="/images/Untitled-design-9.png" alt="About Zilusion" />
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

            {/* Right Copy */}
            <div className="col-lg-6 col-12">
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

              <div className="mt-4 pt-3 border-top border-secondary">
                <h3 className="h4 text-white mb-3">
                  From vision to truth, Zilusion excels in growing spaces that encourage and delight.
                </h3>
                <p className="text-secondary">
                  Choose Zilusion for extraordinary creativity and interest to element that transforms your space into a personalized sanctuary, reflecting your precise style and vision , Innovative designs tailor-made to industrial, hospital, health center, and residential wishes . Zilusion excels in growing specific, purposeful spaces tailor-made in your style, with a focus on high-quality, innovation, and customer delight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <ServicesSection />

      {/* CONTACT SECTION */}
      <div className="elementor elementor-604">
        <ContactSection />
      </div>
    </main>
  );
}
