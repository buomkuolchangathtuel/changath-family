import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/layout.css';

const communityMembers = [
  { img: '/images/footer/community-1.png', name: 'Stephen Tot Changath', title: 'Electrical Engineer' },
  { img: '/images/footer/community-2.png', name: 'Buom Kuol Changath', title: 'Software Engineer & Developer' },
  { img: '/images/footer/community-3.png', name: 'Nyansandey Puor', title: 'Accountant' },
  { img: '/images/footer/community-4.png', name: 'Nyatuach Alabino', title: 'Accountant' },
  { img: '/images/footer/community-5.png', name: 'James Diu Changath', title: 'Lawyer' },
];

const Footer = () => (
  <footer className="footer">
    <style>{`
      .footer-gallery { margin: 2rem 0 1.5rem; border-top: 1px solid rgba(255,255,255,0.15); padding-top: 1.5rem; }
      .footer-gallery h3 { margin-bottom: 1rem; }
      .footer-gallery-grid { display: flex; gap: 12px; flex-wrap: wrap; }
      .footer-member-card { width: calc(20% - 10px); display: flex; flex-direction: column; align-items: center; text-align: center; }
      .footer-member-card img { width: 100%; aspect-ratio: 1/1; object-fit: cover; object-position: top; border-radius: 8px; opacity: 0.88; transition: opacity 0.2s ease, transform 0.2s ease; }
      .footer-member-card img:hover { opacity: 1; transform: scale(1.04); }
      .footer-member-info { margin-top: 8px; display: flex; flex-direction: column; gap: 2px; }
      .footer-member-name { font-size: 0.8rem; font-weight: 600; color: #ffffff; line-height: 1.3; }
      .footer-member-title { font-size: 0.72rem; color: rgba(255,255,255,0.65); font-style: italic; }
      @media (max-width: 768px) { .footer-member-card { width: calc(33.33% - 8px); } }
      @media (max-width: 480px) { .footer-member-card { width: calc(50% - 6px); } }
    `}</style>
    <div className="container">
      <div className="footer-grid">
        <div>
          <h3>Bar Buoy Community Information System</h3>
          <p>A digital platform empowering residents of Bar Buoy Village, South Sudan with timely access to health alerts, agricultural advisories, governance updates, and market information.</p>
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

      <div className="footer-gallery">
        <h3>Our Community</h3>
        <div className="footer-gallery-grid">
          {communityMembers.map((member) => (
            <div className="footer-member-card" key={member.name}>
              <img src={member.img} alt={member.name} />
              <div className="footer-member-info">
                <span className="footer-member-name">{member.name}</span>
                <span className="footer-member-title">{member.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Community Information System — Bar Buoy Village. Developed by Software Engineer <strong>Buom Kuol Changath</strong>.</p>
      </div>
    </div>
  </footer>
);

export default Footer;