import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, User, X } from 'lucide-react';
import Button from '../common/Button';
import { RESTAURANT_INFO } from '../../data/seedData';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/menu', label: 'Food Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/contact', label: 'Contact Us' },
];

export default function MobileDrawer({ isOpen, onClose, currentUser, isAdmin }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
          >
            <div className="drawer-header">
              <Link to="/" className="brand" onClick={onClose}>
                <span className="brand__monogram">R</span>
                <span className="brand__text">
                  <span className="brand__title">Royal Kitchen</span>
                  <span className="brand__subtitle">Est. 1998</span>
                </span>
              </Link>
              <button
                type="button"
                className="drawer-close"
                aria-label="Close menu"
                onClick={onClose}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="drawer-links">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `drawer-link ${isActive ? 'drawer-link--active' : ''}`
                  }
                >
                  <span>{item.label}</span>
                  <ChevronRight size={16} />
                </NavLink>
              ))}
            </nav>

            <div className="drawer-footer">
              <Button to="/reservations" variant="gold" fullWidth onClick={onClose}>
                Reserve a Table
              </Button>
              <Button
                to={isAdmin ? '/admin' : '/login'}
                variant="outline-light"
                fullWidth
                icon={isAdmin ? <ShieldCheck size={15} /> : <User size={15} />}
                onClick={onClose}
              >
                {currentUser ? (isAdmin ? 'Admin Dashboard' : currentUser.name.split(' ')[0]) : 'Customer Login'}
              </Button>
              {isAdmin && (
                <Button
                  to="/login"
                  variant="ghost"
                  fullWidth
                  onClick={onClose}
                  style={{ color: '#d8c18e' }}
                >
                  Account Profile
                </Button>
              )}
              <div className="drawer-meta">
                <div>{RESTAURANT_INFO.addressLine1}</div>
                <div>{RESTAURANT_INFO.phone}</div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
