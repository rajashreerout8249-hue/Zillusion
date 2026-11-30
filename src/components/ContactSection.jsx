import React, { useState } from 'react';

const tabs = [
  { id: 'cn_tab0', label: 'Residential' },
  { id: 'cn_tab1', label: 'Commercial' },
  { id: 'cn_tab2', label: 'Clinic & Hospital' },
  { id: 'cn_tab3', label: 'Other' },
];

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState('cn_tab0');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.email.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section className="elementor-section elementor-top-section elementor-element elementor-element-6435555 elementor-section-full_width" id="contact">
      <div className="elementor-container elementor-column-gap-no">
        <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-10ebe93">
          <div className="elementor-widget-wrap elementor-element-populated">
            <div className="elementor-element elementor-element-344c9b3 elementor-widget elementor-widget-archid-contact-tb">
              <div className="elementor-widget-container">
                <div className="ar-contact-form-content-2 d-flex justify-content-between position-relative">
                  <div className="ar-contact-circle position-absolute wow fadeInRight" data-wow-delay="600ms" data-wow-duration="1000ms"></div>
                  <div className="ar-contact-bg text-center position-absolute">
                    <img src="/images/contact-bg.svg" alt="" />
                  </div>

                  <div className="ar-contact-form-2">
                    <div className="ar-contact-form-text headline pera-content position-relative">
                      <span className="ar-contact-shape position-absolute">
                        <img src="/images/contact-arrow.png" alt="" />
                      </span>
                      <span className="title-slug">Or hit me up</span>
                      <h2 className="tx-split-text split-in-up">
                        Zilusion <span>Where Dream Meets Home</span>
                      </h2>
                    </div>
                  </div>

                  <div className="ar-contact-form-field pera-content">
                    <h5>
                      Zilusion transforms areas with progressive designs that blend capability and aesthetics seamlessly. From modern minimalism to undying beauty, we create environments that encourage and captivate.
                    </h5>

                    <div className="ar-contact-form-tab">
                      <div className="ar-contact-form-tab-btn headline ar-tab-btn">
                        <h3>Services</h3>
                        <ul className="nav nav-tabs" id="contactTab">
                          {tabs.map((tab) => (
                            <li key={tab.id} className="nav-item" role="presentation">
                              <button
                                type="button"
                                className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                              >
                                {tab.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="ar-contact-form-area">
                        <div className="tab-content position-relative" id="contact_tab">
                          <div className="tab-pane show active animated fadeInRight">
                            <div className="contact-form-field">
                              <h3>Message:</h3>
                              <form onSubmit={handleSubmit} className="wpcf7-form">
                                <div className="row">
                                  <div className="col-md-6 mb-3">
                                    <span className="wpcf7-form-control-wrap">
                                      <input
                                        size="40"
                                        maxLength="400"
                                        className="wpcf7-form-control wpcf7-text"
                                        placeholder="Name"
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                        type="text"
                                      />
                                    </span>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <span className="wpcf7-form-control-wrap">
                                      <input
                                        size="40"
                                        maxLength="400"
                                        className="wpcf7-form-control wpcf7-email wpcf7-text"
                                        placeholder="Your email*"
                                        value={formState.email}
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                        required
                                        type="email"
                                      />
                                    </span>
                                  </div>
                                  <div className="col-md-12 mb-3">
                                    <span className="wpcf7-form-control-wrap">
                                      <textarea
                                        cols="40"
                                        rows="4"
                                        maxLength="2000"
                                        className="wpcf7-form-control wpcf7-textarea"
                                        placeholder="Write your text..."
                                        value={formState.message}
                                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                      ></textarea>
                                    </span>
                                  </div>
                                  <div className="col-md-12">
                                    <button type="submit" className="ar-submit-btn">
                                      {submitted ? 'Message Sent!' : 'Send Now'}
                                    </button>
                                  </div>
                                </div>
                                {submitted && (
                                  <div className="wpcf7-response-output mt-3 text-success">
                                    Thank you for your message. It has been sent!
                                  </div>
                                )}
                              </form>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
