/*
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h4>Gale World Wide Movers Pvt Ltd</h4>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13.5 }}>
            Pan-India road-freight (FTL) logistics — temperature-controlled (reefer) and dry
            cargo across fruits, meat, chicken, frozen food, pharma, FMCG and dry goods.
          </p>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/industries">Industries</Link></li>
            <li><Link to="/fleet">Fleet &amp; Capabilities</Link></li>
            <li><Link to="/quality-safety">Quality &amp; Safety</Link></li>
          </ul>
        </div>
        <div>
          <h4>Partner With Us</h4>
          <ul>
            <li><Link to="/partner">Registration Overview</Link></li>
            <li><Link to="/register">Start Registration</Link></li>
            <li><Link to="/resume">Resume a Draft</Link></li>
            <li><Link to="/enquire/transport">Request a Quote</Link></li>
            <li><Link to="/enquire/storage">Cold Storage Enquiry</Link></li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom" style={{ textAlign: 'center', fontSize: 12.5, color: 'rgba(255,255,255,0.5)' }}>
        © {new Date().getFullYear()} Gale World Wide Movers Pvt Ltd. All rights reserved.
      </div>
    </footer>
  );
}
*/

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="container footer-container">

        <div className="footer-grid">

          {/* COMPANY */}
          <div className="footer-company">
            <h4>Gale World Wide Movers Pvt Ltd</h4>

            <p>
              Pan-India road-freight (FTL) logistics — temperature-controlled
              (reefer) and dry cargo across fruits, meat, chicken, frozen food,
              pharma, FMCG and dry goods.
            </p>
          </div>

          {/* COMPANY LINKS */}
          <div className="footer-column">
            <h4>Company</h4>

            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/industries">Industries</Link></li>
              <li><Link to="/fleet">Fleet &amp; Capabilities</Link></li>
              <li><Link to="/quality-safety">Quality &amp; Safety</Link></li>
            </ul>
          </div>

          {/* PARTNER LINKS */}
          <div className="footer-column">
            <h4>Partner With Us</h4>

            <ul>
              <li><Link to="/partner">Registration Overview</Link></li>
              <li><Link to="/register">Start Registration</Link></li>
              <li><Link to="/resume">Resume a Draft</Link></li>
              <li><Link to="/enquire/transport">Request a Quote</Link></li>
              <li><Link to="/enquire/storage">Cold Storage Enquiry</Link></li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div className="footer-column">
            <h4>Support</h4>

            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Gale World Wide Movers Pvt Ltd.
            All rights reserved.
          </p>
        </div>

      </div>

    </footer>
  );
}
