import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/layout.css';
 
const familyMembers = [
  { img: '/images/footer/community-1.png', name: 'Stephen Tot Changath', title: 'Electrical Engineer', initials: 'ST' },
  { img: '/images/footer/community-2.png', name: 'Buom Kuol Changath', title: 'Software Engineer & Developer', initials: 'BK' },
  { img: '/images/footer/community-3.png', name: 'Sunday Moses Puor', title: 'Accountant', initials: 'SM' },
  { img: '/images/footer/community-4.png', name: 'Nyatuach Albino Wal', title: 'Accountant', initials: 'NA' },
  { img: '/images/footer/community-5.png', name: 'James Diu Changath', title: 'Lawyer', initials: 'JD' },
];
 
const MemberCard = ({ member }) => {
  const [imgError, setImgError] = React.useState(false);
 
  return (
    <div className="footer-member-card" key={member.name}>
      {!imgError ? (
        <img
          src={member.img}
          alt={member.name}
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="footer-member-avatar">
          {member.initials}
        </div>
      )}
      <div className="footer-member-info">
        <span className="footer-member-name">{member.name}</span>
        <span className="footer-member-title">{member.title}</span>
      </div>
    </div>
  );
};
 
const Footer = () => (
  <footer className="footer">
    <style>{`
      .footer-gallery { margin: 2rem 0 1.5rem; border-top: 1px solid rgba(255,255,255,0.15); padding-top: 1.5rem; }
      .footer-gallery h3 { margin-bottom: 1rem; }
      .footer-gallery-grid { display: flex; gap: 12px; flex-wrap: wrap; }
 
      .footer-member-card { width: calc(20% - 10px); display: flex; flex-direction: column; align-items: center; text-align: center; }
 
      .footer-member-card img {
        width: 100%;
        aspect-ratio: 1/1;
        object-fit: cover;
        object-position: top;
        border-radius: 8px;
        opacity: 0.88;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }
      .footer-member-card img:hover { opacity: 1; transform: scale(1.04); }
 
      .footer-member-avatar {
        width: 100%;
        aspect-ratio: 1/1;
        border-radius: 8px;
        background: linear-gradient(135deg, #1a4a6e 0%, #2d7dd2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.4rem;
        font-weight: 700;
        color: #ffffff;
        letter-spacing: 0.05em;
        opacity: 0.88;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }
      .footer-member-avatar:hover { opacity: 1; transform: scale(1.04); }
 
      .footer-member-info { margin-top: 8px; display: flex; flex-direction: column; gap: 2px; }
      .footer-member-name { font-size: 0.8rem; font-weight: 600; color: #ffffff; line-height: 1.3; }
      .footer-member-title { font-size: 0.72rem; color: rgba(255,255,255,0.65); font-style: italic; }
 
      .footer-developer-credit {
        margin-top: 0.5rem;
        padding-top: 0.75rem;
        border-top: 1px solid rgba(255,255,255,0.1);
        text-align: center;
        font-size: 0.85rem;
        color: rgba(255,255,255,0.75);
        line-height: 1.6;
      }
      .footer-developer-credit .developer-name {
        color: #4da6ff;
        font-weight: 700;
        font-size: 0.95rem;
        letter-spacing: 0.03em;
      }
 
      @media (max-width: 768px) { .footer-member-card { width: calc(33.33% - 8px); } }
      @media (max-width: 480px) { .footer-member-card { width: calc(50% - 6px); } }
    `}</style>
    <div className="container">
      <div className="footer-grid">
        <div>
          <h3>Changath Family Information System</h3>
          <p>A digital platform empowering residents of Changath Family, South Sudan with timely access to health alerts, agricultural advisories, governance updates, and market information.</p>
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
            <li>Changath Family, South Sudan</li>
            <li>Family Hall, Main Road</li>
            <li>info@family.cg</li>
          </ul>
        </div>
      </div>
 
      <div className="footer-gallery">
        <h3>Our Family</h3>
        <div className="footer-gallery-grid">
          {familyMembers.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
 
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Changath Family Information System. All rights reserved.</p>
        <div className="footer-developer-credit">
          Designed &amp; Developed by <span className="developer-name">Buom Kuol Changath</span> — Software Engineer &amp; Developer
        </div>
      </div>
    </div>
  </footer>
);
 
export default Footer;