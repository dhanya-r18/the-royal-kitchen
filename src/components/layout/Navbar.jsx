import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, User } from 'lucide-react';
import Button from '../common/Button';
import MobileDrawer from './MobileDrawer';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { currentUser, isAdmin } = useAuth();
  const location = useLocation();

  const isLightStartRoute = location.pathname === '/login';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const navClass = [
    'navbar',
    scrolled || isLightStartRoute ? 'navbar--scrolled' : 'navbar--transparent',
  ].join(' ');

  return (
    <>
      <header className={navClass}>
        <div className="container navbar__inner">
          <Link to="/" className="brand" aria-label="The Royal Kitchen Home">
            <span className="brand__monogram">R</span>
            <span className="brand__text">
              <span className="brand__title">The Royal Kitchen</span>
              <span className="brand__subtitle">Heritage Fine Dining</span>
            </span>
          </Link>

          <nav className="navbar__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar__actions">
            {isAdmin ? (
              <Link to="/admin" className="navbar__account-btn">
                <ShieldCheck size={16} />
                <span>Admin</span>
              </Link>
            ) : (
              <Link to="/login" className="navbar__account-btn">
                <User size={16} />
                <span>{currentUser ? currentUser.name.split(' ')[0] : 'Login'}</span>
              </Link>
            )}
            <Button to="/reservations" variant="gold" size="sm">
              Reserve a Table
            </Button>
          </div>

          <button
            type="button"
            className="navbar__mobile-toggle"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentUser={currentUser}
        isAdmin={isAdmin}
      />
    </>
  );
}
