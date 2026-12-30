import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Twitter,
} from 'lucide-react';
import Button from '../common/Button';
import { RESTAURANT_INFO } from '../../data/seedData';
import { useToast } from '../../context/ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      addToast({
        type: 'error',
        title: 'Invalid Email',
        message: 'Please enter a valid email address to join our guest list.',
      });
      return;
    }
    setEmail('');
    addToast({
      type: 'success',
      title: 'Welcome to the Table',
      message: 'You are subscribed to seasonal tasting menus and private dinner invitations.',
    });
  };

  return (
    <footer className="footer">
      <div className="footer__top-bar">
        <div className="container footer__newsletter">
          <div className="footer__newsletter-copy">
            <h3>Letters from the Royal Table</h3>
            <p>Receive invitations to seasonal tasting menus, chef’s evenings, and festive banquets.</p>
          </div>
          <form className="footer__newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address for newsletter"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type="submit" variant="gold">
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      <div className="footer__main">
        <div className="container footer__grid">
          <div>
            <Link to="/" className="brand">
              <span className="brand__monogram">R</span>
              <span className="brand__text">
                <span className="brand__title">The Royal Kitchen</span>
                <span className="brand__subtitle">Est. 1998</span>
              </span>
            </Link>
            <p className="footer__brand-desc">
              A sanctuary of classic hospitality where Royal South Indian coastal wisdom,
              slow-simmered North Indian artistry, and Imperial Chinese wok craft gather
              beneath antique brass chandeliers.
            </p>
            <div className="footer__socials">
              <a href="#instagram" aria-label="Instagram" className="footer__social-link" onClick={(e) => e.preventDefault()}>
                <Instagram size={17} />
              </a>
              <a href="#facebook" aria-label="Facebook" className="footer__social-link" onClick={(e) => e.preventDefault()}>
                <Facebook size={17} />
              </a>
              <a href="#twitter" aria-label="Twitter" className="footer__social-link" onClick={(e) => e.preventDefault()}>
                <Twitter size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Explore</h4>
            <ul className="footer__list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Our Heritage</Link></li>
              <li><Link to="/menu">Culinary Menu</Link></li>
              <li><Link to="/gallery">Food & Ambiance Gallery</Link></li>
              <li><Link to="/reservations">Table Reservation</Link></li>
              <li><Link to="/contact">Contact & Private Dining</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Dining Hours</h4>
            <div>
              {RESTAURANT_INFO.hours.map((item) => (
                <div className="footer__hours-row" key={item.label}>
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.8rem', marginTop: '0.9rem', color: 'rgba(216,193,142,0.75)' }}>
              <Clock size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Valet parking & smart-elegant attire requested.
            </p>
          </div>

          <div>
            <h4 className="footer__heading">Reservations & Desk</h4>
            <div className="footer__contact-item">
              <MapPin size={17} />
              <span>
                {RESTAURANT_INFO.addressLine1}
                <br />
                {RESTAURANT_INFO.addressLine2}
              </span>
            </div>
            <div className="footer__contact-item">
              <Phone size={17} />
              <span>
                {RESTAURANT_INFO.phone}
                <br />
                {RESTAURANT_INFO.conciergePhone}
              </span>
            </div>
            <div className="footer__contact-item">
              <Mail size={17} />
              <span>{RESTAURANT_INFO.email}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} The Royal Kitchen. All rights reserved.</span>
          <div className="footer__bottom-links">
            <Link to="/login">Customer Portal</Link>
            <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <ShieldCheck size={14} /> Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
