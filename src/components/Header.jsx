import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll listener for sticky header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileDropdownOpen(false);
    if (document.body.classList.contains('mobile_menu_overlay_on')) {
      document.body.classList.remove('mobile_menu_overlay_on');
    }
  }, [location.pathname]);

  const toggleMobileMenu = () => {
    const nextState = !mobileMenuOpen;
    setMobileMenuOpen(nextState);
    if (nextState) {
      document.body.classList.add('mobile_menu_overlay_on');
    } else {
      document.body.classList.remove('mobile_menu_overlay_on');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate('/portfolios');
      setMobileMenuOpen(false);
      document.body.classList.remove('mobile_menu_overlay_on');
    }
  };

  const isServiceActive =
    location.pathname.includes('residential-interior-design') ||
    location.pathname.includes('commercial-interior-design') ||
    location.pathname.includes('clinic-hospital-interior-design') ||
    location.pathname.startsWith('/services');

  return (
    <>
      <header id="ar-header" className={`ar-header-section header_style_two ${isSticky ? 'sticky-on' : ''}`}>
        <div className="ar-header-content d-flex justify-content-between align-items-center">
          <div className="brand-logo">
            <Link to="/">
              <img src="/images/Untitled-design-22-e1720501751504.png" alt="Zilusion Design" />
            </Link>
          </div>

          <nav className="main-navigation clearfix ul-li">
            <ul id="main-nav" className="nav navbar-nav clearfix">
              <li className={`menu-item ${location.pathname === '/' ? 'current-menu-item' : ''}`}>
                <Link to="/">Home</Link>
              </li>
              <li className={`menu-item ${location.pathname === '/about' ? 'current-menu-item' : ''}`}>
                <Link to="/about">About</Link>
              </li>
              <li className={`menu-item dropdown ${isServiceActive ? 'current-menu-item' : ''}`}>
                <Link to="/residential-interior-design">Service <i className="far fa-angle-down service-menu-arrow" aria-hidden="true"></i></Link>
                <ul className="dropdown-menu clearfix">
                  <li className={location.pathname === '/residential-interior-design' ? 'active' : ''}>
                    <Link to="/residential-interior-design">Residential Interior Design</Link>
                  </li>
                  <li className={location.pathname === '/commercial-interior-design' ? 'active' : ''}>
                    <Link to="/commercial-interior-design">Commercial Interior Design</Link>
                  </li>
                  <li className={location.pathname === '/clinic-hospital-interior-design' ? 'active' : ''}>
                    <Link to="/clinic-hospital-interior-design">Clinic &amp; Hospital Interior Design</Link>
                  </li>
                </ul>
              </li>
              <li className={`menu-item ${location.pathname === '/portfolios' || location.pathname === '/portfolio' ? 'current-menu-item' : ''}`}>
                <Link to="/portfolios">Portfolios</Link>
              </li>
              <li className={`menu-item ${location.pathname === '/contact' ? 'current-menu-item' : ''}`}>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <div className="header-cta-ofcanvas d-flex align-items-center">
            <div className="cta-btn-grp d-flex align-items-center position-relative">
              <a href="tel:+919890129983">
                <span>Call Us </span>
                <strong>9890129983</strong>
                <b>or</b>
              </a>
              <Link to="/contact">
                <span>Schedule Meeting</span>
                <strong>Book Appointment</strong>
                <b>or</b>
              </Link>
            </div>

            <div id="open_offcanvas" className="ofcanvas_btn open_mobile_menu" onClick={toggleMobileMenu}>
              <div className="bars-outer clearfix">
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* OFF-CANVAS / MOBILE MENU */}
      <div className={`mobile_menu position-relative ${mobileMenuOpen ? 'mobile_menu_on' : ''}`}>
        <div className={`mobile_menu_wrap ${mobileMenuOpen ? 'mobile_menu_on' : ''}`}>
          <div className="mobile_menu_overlay open_mobile_menu" onClick={toggleMobileMenu}></div>
          <div className="mobile_menu_content d-flex">
            <div className="mobile_menu_nav">
              <div className="mobile_menu_close open_mobile_menu" onClick={toggleMobileMenu}>
                <i className="fal fa-times fa-xmark"></i>
              </div>

              <div className="m-brand-logo">
                <Link to="/" onClick={toggleMobileMenu}>
                  <img src="/images/Untitled-design-22-e1720501751504.png" alt="Zilusion Design" />
                </Link>
              </div>

              <div className="mobile-search-bar position-relative">
                <form onSubmit={handleSearchSubmit}>
                  <input
                    type="text"
                    name="search"
                    placeholder="Search Keywords.."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button type="submit"><i className="fal fa-search fa-magnifying-glass"></i></button>
                </form>
              </div>

              <nav className="mobile-main-navigation clearfix ul-li">
                <ul id="m-main-nav" className="navbar-nav text-capitalize clearfix">
                  <li className={`menu-item ${location.pathname === '/' ? 'current-menu-item' : ''}`}>
                    <Link to="/" onClick={toggleMobileMenu}>Home</Link>
                  </li>
                  <li className={`menu-item ${location.pathname === '/about' ? 'current-menu-item' : ''}`}>
                    <Link to="/about" onClick={toggleMobileMenu}>About</Link>
                  </li>
                  <li className={`menu-item dropdown ${isServiceActive ? 'current-menu-item' : ''}`}>
                    <div className="d-flex align-items-center justify-content-between">
                      <Link to="/residential-interior-design" onClick={toggleMobileMenu}>Service</Link>
                      <span
                        className={`dropdown-btn ${mobileDropdownOpen ? 'active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileDropdownOpen(!mobileDropdownOpen);
                        }}
                        style={{ cursor: 'pointer', padding: '6px 12px' }}
                      >
                        <i className={`far fa-angle-down ${mobileDropdownOpen ? 'active' : ''}`}></i>
                      </span>
                    </div>
                    {mobileDropdownOpen && (
                      <ul className="dropdown-menu clearfix d-block">
                        <li>
                          <Link to="/residential-interior-design" onClick={toggleMobileMenu}>
                            Residential Interior Design
                          </Link>
                        </li>
                        <li>
                          <Link to="/commercial-interior-design" onClick={toggleMobileMenu}>
                            Commercial Interior Design
                          </Link>
                        </li>
                        <li>
                          <Link to="/clinic-hospital-interior-design" onClick={toggleMobileMenu}>
                            Clinic &amp; Hospital Interior Design
                          </Link>
                        </li>
                      </ul>
                    )}
                  </li>
                  <li className={`menu-item ${location.pathname === '/portfolios' || location.pathname === '/portfolio' ? 'current-menu-item' : ''}`}>
                    <Link to="/portfolios" onClick={toggleMobileMenu}>Portfolios</Link>
                  </li>
                  <li className={`menu-item ${location.pathname === '/contact' ? 'current-menu-item' : ''}`}>
                    <Link to="/contact" onClick={toggleMobileMenu}>Contact</Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="mobile_menu_img">
              <div className="inner-img"><img src="/images/blog-list1.jpg" alt="" /></div>
              <div className="inner-img"><img src="/images/blog-list2.jpg" alt="" /></div>
              <div className="inner-img"><img src="/images/blog-list3.jpg" alt="" /></div>
              <div className="inner-img"><img src="/images/blog-list4.jpg" alt="" /></div>
              <div className="inner-img"><img src="/images/blgd1.jpg" alt="" /></div>
              <div className="inner-img"><img src="/images/pf2.jpg" alt="" /></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
