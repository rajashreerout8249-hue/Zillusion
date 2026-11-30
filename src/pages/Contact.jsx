import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    alert(
      `Thank you, ${formData.firstName}! We have received your message and will get in touch with you shortly.`
    );
    setFormData({
      firstName: '',
      phone: '',
      email: '',
      message: '',
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="bg-pattern">
      {/* BREADCRUMB HEADER */}
      <section id="ar-breadcrumb" className="ar-breadcrumb-section">
        <div
          className="ar-breadcrumb-content position-relative text-center headline ul-li"
          style={{ backgroundImage: 'url(/images/bread-bg.jpg)', backgroundSize: 'cover' }}
        >
          <div className="background_overlay"></div>
          <h2>Contact</h2>
          <div className="ar-breadcrumb-item">
            <ul className="text-uppercase">
              <li>
                <Link to="/">Home &nbsp;</Link>
              </li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CONTACT INFO & FORM SECTION */}
      <div className="elementor elementor-705 py-5">
        <div className="container my-4">
          <div className="row g-5 align-items-center">
            {/* Left Column: Form */}
            <div className="col-lg-6 col-12">
              <div className="ar-contact-page-form headline pera-content">
                <h3>Contact Us</h3>
                <p>
                  For more information, please contact us. We look forward to assisting you with your inquiries and providing exceptional service.
                </p>

                <div className="wpcf7">
                  <form onSubmit={handleSubmit} className="wpcf7-form">
                    <div className="mb-3">
                      <label className="form-label text-uppercase small text-white fw-semibold">Fast Name*</label>
                      <input
                        type="text"
                        name="firstName"
                        className="form-control bg-dark text-white border-secondary py-3"
                        placeholder="Fast Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-uppercase small text-white fw-semibold">phone number*</label>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control bg-dark text-white border-secondary py-3"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-uppercase small text-white fw-semibold">Email Address*</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control bg-dark text-white border-secondary py-3"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-uppercase small text-white fw-semibold">Message*</label>
                      <textarea
                        name="message"
                        rows="5"
                        className="form-control bg-dark text-white border-secondary py-3"
                        placeholder="Type Your message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="btn text-white fw-bold px-4 py-3 text-uppercase w-100"
                      style={{ background: 'var(--ar-base-color-2, #f99b36)' }}
                    >
                      Send messages
                    </button>

                    {submitted && (
                      <div className="alert alert-success mt-3" role="alert">
                        Thank you for your message. It has been sent.
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>

            {/* Right Column: Contact info & image */}
            <div className="col-lg-6 col-12">
              <div className="row g-4 mb-4">
                <div className="col-sm-6 col-12">
                  <div
                    className="p-4 rounded-3 h-100 text-center"
                    style={{ background: '#141515', border: '1px solid #282a2a' }}
                  >
                    <div className="mb-3">
                      <i className="flaticon flaticon-call text-warning fs-1"></i>
                    </div>
                    <h4 className="text-white h5 mb-2">Phone Number</h4>
                    <a href="tel:+919890129983" className="text-secondary text-decoration-none d-block">
                      +919890129983
                    </a>
                  </div>
                </div>

                <div className="col-sm-6 col-12">
                  <div
                    className="p-4 rounded-3 h-100 text-center"
                    style={{ background: '#141515', border: '1px solid #282a2a' }}
                  >
                    <div className="mb-3">
                      <a
                        href="https://www.google.com/maps/place/City+Centre/@18.517497,73.872213,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2c0451f6d52b5:0x9a625cafe5ee8270!8m2!3d18.517497!4d73.8747933!16s%2Fg%2F11d_2g5srf?entry=ttu"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="flaticon flaticon-location text-warning fs-1"></i>
                      </a>
                    </div>
                    <h4 className="text-white h5 mb-2">
                      <a
                        href="https://www.google.com/maps/place/City+Centre/@18.517497,73.872213,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2c0451f6d52b5:0x9a625cafe5ee8270!8m2!3d18.517497!4d73.8747933!16s%2Fg%2F11d_2g5srf?entry=ttu"
                        target="_blank"
                        rel="noreferrer"
                        className="text-white text-decoration-none"
                      >
                        Location
                      </a>
                    </h4>
                    <p className="text-secondary small mb-0">
                      Office 102 city centre, synagogue street mg road pune
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center rounded-4 overflow-hidden" style={{ background: '#141515' }}>
                <img
                  src="/images/Untitled-design-14.png"
                  alt="Zilusion Contact"
                  className="img-fluid rounded-4"
                  style={{ maxHeight: '420px', objectFit: 'contain' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* GOOGLE MAPS EMBED */}
      <section className="w-100">
        <div style={{ width: '100%', height: '420px', filter: 'invert(90%) hue-rotate(180deg)' }}>
          <iframe
            src="https://maps.google.com/maps?q=ZILUSION%20DESIGNS%2C%20Office%20no%20102%2C%20City%20Tower%2C%2010%2C%20Synagogue%20St%2C%20opposite%20to%20oriental%20bank%2C%20Camp%2C%20Pune%2C%20Maharashtra%20411001&t=m&z=12&output=embed&iwloc=near"
            title="ZILUSION DESIGNS Office Location"
            aria-label="ZILUSION DESIGNS Office Location"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* SHARED 4-TAB CONTACT SECTION */}
      <div className="elementor elementor-604">
        <ContactSection />
      </div>
    </main>
  );
}
