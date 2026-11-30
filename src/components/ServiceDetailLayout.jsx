import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ContactSection from './ContactSection';

const serviceCategories = [
  {
    id: 'residential',
    name: 'Residential',
    path: '/residential-interior-design',
  },
  {
    id: 'commercial',
    name: 'Commercial / Office',
    path: '/commercial-interior-design',
  },
  {
    id: 'clinic',
    name: 'Clinic & Hospital',
    path: '/clinic-hospital-interior-design',
  },
];

export default function ServiceDetailLayout({
  title,
  breadcrumbText,
  featuredImage,
  heading,
  paragraph1,
  paragraph2,
  processIntro,
  steps,
  bottomParagraph,
}) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <main className="bg-pattern">
      {/* BREADCRUMB */}
      <section id="ar-breadcrumb" className="ar-breadcrumb-section">
        <div
          className="ar-breadcrumb-content position-relative text-center headline ul-li"
          style={{ backgroundImage: 'url(/images/bread-bg.jpg)', backgroundSize: 'cover' }}
        >
          <div className="background_overlay"></div>
          <h2>{title}</h2>
          <div className="ar-breadcrumb-item">
            <ul className="text-uppercase">
              <li>
                <Link to="/">Home &nbsp;</Link>
              </li>
              <li>{breadcrumbText}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SERVICE CONTENT CONTAINER */}
      <section className="inner-section-padding py-5">
        <div className="container my-4">
          <div className="row g-5">
            {/* MAIN COLUMN */}
            <div className="col-lg-8 col-12">
              <div className="service-details-content">
                <div className="service-feat-img mb-4 rounded-4 overflow-hidden">
                  <img src={featuredImage} alt={heading} className="w-100 object-fit-cover" style={{ maxHeight: '440px' }} />
                </div>

                <h2 className="text-white fw-bold mb-3">{heading}</h2>
                <p className="text-secondary leading-relaxed mb-4">{paragraph1}</p>
                <p className="text-secondary leading-relaxed mb-5">{paragraph2}</p>

                {/* 3 SIMPLE STEPS */}
                <div className="service-steps-wrapper my-5 pt-3">
                  <h3 className="text-white fw-bold mb-3">3 Simple Steps to Process</h3>
                  <p className="text-secondary mb-4">{processIntro}</p>

                  <div className="row g-4 mt-2">
                    {steps.map((st, idx) => (
                      <div key={idx} className="col-md-4 col-12">
                        <div className="ar-sd-items position-relative text-center p-4 rounded-4 h-100" style={{ background: '#121313', border: '1px solid #242626' }}>
                          <div className="sd-icon d-flex justify-content-center align-items-center mx-auto mb-3 text-warning fs-3" style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(249, 155, 54, 0.1)' }}>
                            <i aria-hidden="true" className={st.icon}></i>
                          </div>
                          <div className="sd-text">
                            <h4 className="text-white h5 mb-2">{st.title}</h4>
                            <p className="text-secondary small mb-0">{st.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {bottomParagraph && (
                  <p className="text-secondary leading-relaxed mt-4">{bottomParagraph}</p>
                )}
              </div>
            </div>

            {/* SIDEBAR COLUMN */}
            <div className="col-lg-4 col-12">
              <div className="ar-sidebar-widget p-4 rounded-4" style={{ background: '#121313', border: '1px solid #242626' }}>
                <div className="ar-category-widget headline ul-li-block">
                  <h3 className="ar-widget-title text-white h5 pb-3 border-bottom border-secondary mb-4">
                    Services Category
                  </h3>
                  <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                    {serviceCategories.map((cat) => {
                      const isActive = location.pathname === cat.path;
                      return (
                        <li key={cat.id}>
                          <Link
                            to={cat.path}
                            className={`d-flex justify-content-between align-items-center p-3 rounded-3 text-decoration-none transition ${
                              isActive ? 'bg-warning text-dark fw-bold' : 'text-light'
                            }`}
                            style={{ background: isActive ? 'var(--ar-base-color-2)' : '#191b1b' }}
                          >
                            <span>{cat.name}</span>
                            <i className="far fa-long-arrow-right"></i>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="appointment-sidebar-box p-4 rounded-3 text-center mt-4" style={{ background: 'linear-gradient(135deg, rgba(249,155,54,0.15) 0%, rgba(20,20,20,0.8) 100%)', border: '1px solid rgba(249,155,54,0.3)' }}>
                    <h4 className="text-white h5 mb-2">Need a Consultation?</h4>
                    <p className="text-secondary small mb-3">Schedule a meeting with our expert design team today.</p>
                    <Link to="/contact" className="ar-btn-2 text-decoration-none d-inline-block">
                      <span>Book Appointment</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <div className="elementor elementor-604">
        <ContactSection />
      </div>
    </main>
  );
}
