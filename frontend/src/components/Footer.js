import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/layout.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <h3>Bar Buoy Community Information System</h3>
          <p>
            A digital platform empowering residents of Bar Buoy Village, South Sudan
            with timely access to health alerts, agricultural advisories, governance updates,
            and market information.
          </p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/announcements">Announcements</Link></li>
            <li><Link to="/register">Member Registration</Link></li>
            <li><Link to="/report">Report an Issue</Link></li>
            <li><Link to="/admin/login">Admin Portal</Link></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li>Bar Buoy Village, South Sudan</li>
            <li>Community Hall, Main Road</li>
            <li>info@barbuoy.ss</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Community Information System — Bar Buoy Village. Developed by BUOM KUOL CHANGATH.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
