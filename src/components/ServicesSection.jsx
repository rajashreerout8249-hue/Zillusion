import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 1,
    title: 'Residential Interior Design',
    desc: 'Transforming homes with undying fashion and personalised touches.',
    icon: <i aria-hidden="true" className="fas fa-chair"></i>,
    backImg: '/images/service-residential-updated.jpg',
    link: '/residential-interior-design',
  },
  {
    id: 2,
    title: 'Commercial Interior design',
    desc: 'Innovative designs that redefine your workspace, enhancing efficiency and inspiring creativity.',
    icon: <i aria-hidden="true" className="flaticon flaticon-house"></i>,
    backImg: '/images/service-commercial-updated.jpg',
    link: '/commercial-interior-design',
  },
  {
    id: 3,
    title: 'Clinic & Hospital Interior Design',
    desc: 'Modernize healthcare areas with sensible, patient-targeted interior design',
    icon: <i aria-hidden="true" className="far fa-hospital"></i>,
    backImg: '/images/service-clinic-updated.jpg',
    link: '/clinic-hospital-interior-design',
  },
];

export default function ServicesSection() {
  return (
    <section id="ar-service-2" className="ar-service-section-2 position-relative">
      <div className="ar-service-bg text-center position-absolute">
        <img src="/images/service-bg.svg" alt="" />
      </div>

      <div className="ar-service-circle position-absolute wow fadeInLeft" data-wow-delay="600ms" data-wow-duration="1000ms">
        <div className="inner-img">
          <img src="/images/Untitled-design-6-e1719562211804.png" alt="" />
        </div>
      </div>

      <div className="container">
        <div className="ar-section-title-2 headline pera-content">
          <div className="subtitle position-relative text-uppercase wow fadeInRight" data-wow-delay="400ms" data-wow-duration="1200ms">
            <div className="subtitle-shape position-absolute">
              <svg width="87" height="66" viewBox="0 0 87 66" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M84 3H29C14.6406 3 3 14.6406 3 29V63" stroke="white" />
                <circle cx="84" cy="3" r="3" fill="white" />
                <circle cx="3" cy="63" r="3" fill="white" />
              </svg>
            </div>
            Services
          </div>
          <h2 className="sec_title tx-split-text split-in-right">Creating Stylish and Functional Spaces</h2>
          <p>
            Zilusion gives professional indoors layout answers tailor-made to elevate areas with beauty and capability, that specialize in residential and industrial projects.
          </p>
        </div>

        <div className="ar-service-content-2">
          <div className="ar-service-slider-2">
            <div className="row g-4">
              {services.map((item) => (
                <div key={item.id} className="col-lg-4 col-md-6 col-12">
                  <div className="ar-service-flipbox-2">
                    <div className="ar-service-item-2 position-relative">
                      {/* FRONT CARD */}
                      <div className="service-font position-relative">
                        <div className="item-bg-2 position-absolute">
                          <img src="/images/s_item_bg1.png" alt="" />
                        </div>
                        <div className="item-bg position-absolute">
                          <svg
                            version="1.0"
                            xmlns="http://www.w3.org/2000/svg"
                            width="358"
                            height="278"
                            viewBox="0 0 358.000000 278.000000"
                            preserveAspectRatio="xMidYMid meet"
                          >
                            <g transform="translate(0.000000,278.000000) scale(0.100000,-0.100000)" fill="#000000" stroke="none">
                              <path d="M36 2755 c-13 -14 -26 -39 -30 -56 -8 -41 -8 -2577 0 -2618 4 -17 17-42 30 -56 l23 -25 1731 0 1731 0 24 24 c13 13 26 39 30 57 3 19 4 514 3 1101 l-3 1067 -21 28 -21 28 -503 5 -503 5 -21 28 c-19 26 -21 44 -24 190 -3 185 -5 200 -32 227 -20 20 -38 20 -1205 20 l-1186 0 -23 -25z" />
                            </g>
                          </svg>
                        </div>
                        <div className="service-icon">{item.icon}</div>
                        <div className="service-text headline pera-content">
                          <h3 className="service_title">
                            <Link to={item.link}>{item.title}</Link>
                          </h3>
                          <p>{item.desc}</p>
                        </div>
                      </div>

                      {/* BACK CARD */}
                      <div className="service-back position-absolute">
                        <div className="service-shape position-absolute">
                          <img src="/images/ser-back1.png" alt="" />
                        </div>
                        <div className="service-icon position-absolute d-flex justify-content-center align-items-center">
                          <Link className="d-flex justify-content-center align-items-center" to={item.link}>
                            <i className="far fa-long-arrow-right"></i>
                          </Link>
                        </div>
                        <div className="service-img position-absolute">
                          <img src={item.backImg} alt={item.title} />
                        </div>
                        <div className="service-text headline pera-content">
                          <h3 className="service_title">
                            <Link to={item.link}>{item.title}</Link>
                          </h3>
                          <p>{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
