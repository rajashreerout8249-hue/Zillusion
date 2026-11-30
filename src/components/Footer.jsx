import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="ar-footer-bottom-2">
      <div className="container">
        <div className="ar-footer-bottom-content d-flex justify-content-between align-items-center">
          <div className="brand-logo">
            <Link to="/">
              <img src="/images/Untitled-design-52-e1720501480800.png" alt="Zilusion Design" />
            </Link>
          </div>
          <div className="footer-menu ul-li">
            <ul>
              <li><Link to="/portfolios">Portfilio</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-btn text-uppercase"></div>
        </div>

        <div className="ar-footer-bottom-copyright ul-li d-flex justify-content-between align-items-center pera-content">
          <span>Creative Interior  Company in India</span>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-condition">Terms &amp; Conditions</Link></li>
          </ul>
          <p>© Copyright. 2024  All rights reserved zilusiondesign.in</p>
        </div>
      </div>
    </footer>
  );
}
