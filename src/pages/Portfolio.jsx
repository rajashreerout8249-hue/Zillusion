import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { portfolioImages } from '../data/portfolioImages';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Residential');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const items = portfolioImages.filter((item) => {
    if (activeFilter === 'All') return true;
    return item.category === activeFilter;
  });

  return (
    <main className="bg-pattern">
      {/* BREADCRUMB */}
      <section id="ar-breadcrumb" className="ar-breadcrumb-section">
        <div
          className="ar-breadcrumb-content position-relative text-center headline ul-li"
          style={{ backgroundImage: 'url(/images/bread-bg.jpg)', backgroundSize: 'cover' }}
        >
          <div className="background_overlay"></div>
          <h2>Portfolios</h2>
          <div className="ar-breadcrumb-item">
            <ul className="text-uppercase">
              <li>
                <Link to="/">Home &nbsp;</Link>
              </li>
              <li>Portfolios</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PORTFOLIO GALLERY */}
      <section className="inner-section-padding py-5">
        <div className="container my-4">
          <div className="custom-gallery-tabs text-center mb-5">
            <div className="gallery-tab-buttons d-inline-flex gap-3 p-2 rounded-pill" style={{ background: '#141616', border: '1px solid #2a2d2d' }}>
              <button
                type="button"
                className={`btn rounded-pill px-4 py-2 fw-bold text-uppercase border-0 transition ${
                  activeFilter === 'Residential' ? 'btn-warning text-dark' : 'text-white'
                }`}
                style={{
                  background: activeFilter === 'Residential' ? 'var(--ar-base-color-2)' : 'transparent',
                }}
                onClick={() => setActiveFilter('Residential')}
              >
                Residential
              </button>
              <button
                type="button"
                className={`btn rounded-pill px-4 py-2 fw-bold text-uppercase border-0 transition ${
                  activeFilter === 'Commercial' ? 'btn-warning text-dark' : 'text-white'
                }`}
                style={{
                  background: activeFilter === 'Commercial' ? 'var(--ar-base-color-2)' : 'transparent',
                }}
                onClick={() => setActiveFilter('Commercial')}
              >
                Commercial
              </button>
              <button
                type="button"
                className={`btn rounded-pill px-4 py-2 fw-bold text-uppercase border-0 transition ${
                  activeFilter === 'All' ? 'btn-warning text-dark' : 'text-white'
                }`}
                style={{
                  background: activeFilter === 'All' ? 'var(--ar-base-color-2)' : 'transparent',
                }}
                onClick={() => setActiveFilter('All')}
              >
                All Projects
              </button>
            </div>
          </div>

          <div className="row g-4 foogallery-grid">
            {items.map((item) => (
              <div key={item.id} className="col-lg-4 col-md-6 col-12">
                <div
                  className="portfolio-thumb-card position-relative overflow-hidden rounded-4"
                  onClick={() => setSelectedImage(item)}
                  style={{ cursor: 'pointer', background: '#121313', border: '1px solid #222525' }}
                >
                  <div className="portfolio-thumb-img overflow-hidden" style={{ height: '260px' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-100 h-100 object-fit-cover transition"
                      loading="lazy"
                    />
                  </div>
                  <div className="portfolio-thumb-hover d-flex align-items-center justify-content-center position-absolute inset-0">
                    <span className="badge-zoom rounded-circle d-flex align-items-center justify-content-center">
                      <i className="fas fa-search-plus"></i>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {selectedImage && (
        <div
          className="modal-lightbox-backdrop position-fixed inset-0 d-flex align-items-center justify-content-center p-3"
          style={{
            zIndex: 99999,
            background: 'rgba(0, 0, 0, 0.92)',
            backdropFilter: 'blur(8px)',
          }}
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="modal-lightbox-inner position-relative p-2"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '90vw', maxHeight: '90vh' }}
          >
            <button
              type="button"
              className="btn-close-lightbox position-absolute top-0 end-0 m-3 text-white border-0 bg-dark rounded-circle p-2"
              onClick={() => setSelectedImage(null)}
              style={{ zIndex: 10, width: '40px', height: '40px' }}
            >
              <i className="fas fa-times fs-5"></i>
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="rounded-3 shadow-lg"
              style={{ maxWidth: '88vw', maxHeight: '82vh', objectFit: 'contain' }}
            />
          </div>
        </div>
      )}

      {/* CONTACT */}
      <div className="elementor elementor-604">
        <ContactSection />
      </div>
    </main>
  );
}
