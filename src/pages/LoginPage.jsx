import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  Eye,
  EyeOff,
  LogOut,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { formatDate, formatTime12h, getInitials } from '../utils/formatters';
import { validateLogin, validateSignup } from '../utils/validators';
import './LoginPage.css';

function getStatusVariant(status) {
  if (status === 'Confirmed') return 'success';
  if (status === 'Pending') return 'warning';
  if (status === 'Cancelled') return 'danger';
  return 'info';
}

export default function LoginPage() {
  const { currentUser, isAdmin, login, register, logout } = useAuth();
  const { reservations } = useData();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setAuthError('');
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleDemoFill = (role) => {
    setMode('login');
    setErrors({});
    setAuthError('');
    if (role === 'admin') {
      setForm((prev) => ({
        ...prev,
        email: 'admin@royalkitchen.com',
        password: 'password123',
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        email: 'guest@royalkitchen.com',
        password: 'password123',
      }));
    }
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors =
      mode === 'login' ? validateLogin(form) : validateSignup(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result =
        mode === 'login'
          ? await login(form.email, form.password)
          : await register({
              name: form.name,
              email: form.email,
              phone: form.phone,
              password: form.password,
            });

      if (!result.ok) {
        setAuthError(result.error);
        return;
      }

      addToast({
        type: 'success',
        title: `Welcome, ${result.user.name.split(' ')[0]}`,
        message:
          result.user.role === 'admin'
            ? 'Redirecting you to the Admin Dashboard.'
            : 'You are now signed in to your Royal Kitchen account.',
      });

      if (result.user.role === 'admin') {
        navigate('/admin');
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Logged-in Portal View
  if (currentUser) {
    const myReservations = reservations.filter(
      (r) => r.email.toLowerCase() === currentUser.email.toLowerCase()
    );

    return (
      <section className="login-section">
        <div className="container">
          <div className="portal-card">
            <div className="portal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
                <div className="portal-avatar">{getInitials(currentUser.name)}</div>
                <div>
                  <span className="eyebrow eyebrow--left" style={{ marginBottom: 4 }}>
                    {isAdmin ? 'Administrator Account' : 'Valued Guest Portal'}
                  </span>
                  <h2 style={{ fontSize: '2.1rem' }}>{currentUser.name}</h2>
                  <p style={{ fontSize: '0.9rem' }}>
                    {currentUser.email} {currentUser.phone ? `• ${currentUser.phone}` : ''}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {isAdmin && (
                  <Button to="/admin" variant="gold" icon={<ShieldCheck size={15} />}>
                    Admin Dashboard
                  </Button>
                )}
                <Button to="/reservations" variant="dark" icon={<Calendar size={15} />}>
                  Reserve a Table
                </Button>
                <Button
                  variant="outline"
                  icon={<LogOut size={15} />}
                  onClick={() => {
                    logout();
                    addToast({ type: 'info', title: 'Signed Out', message: 'We look forward to your next visit.' });
                  }}
                >
                  Sign Out
                </Button>
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.7rem' }}>Your Table Reservations</h3>
              <Badge variant="gold">{myReservations.length} Total</Badge>
            </div>

            {myReservations.length === 0 ? (
              <div className="empty-state" style={{ padding: '2.75rem 1.5rem' }}>
                <Sparkles size={32} className="empty-state__icon" />
                <h3>No Reservations Yet</h3>
                <p>Reserve your next candlelit lunch or dinner and track your bookings right here.</p>
                <Button to="/reservations" variant="gold">
                  Book Your First Table
                </Button>
              </div>
            ) : (
              <div className="portal-bookings">
                {myReservations.map((res) => (
                  <div key={res.id} className="portal-booking-row">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: 4 }}>
                        <strong style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.1em', color: '#2a1a12' }}>
                          {res.refCode}
                        </strong>
                        <Badge variant={getStatusVariant(res.status)}>{res.status}</Badge>
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#5c4638' }}>
                        {formatDate(res.date)} at {formatTime12h(res.time)} • {res.guests}{' '}
                        {res.guests === 1 ? 'Guest' : 'Guests'} • {res.seatingPreference}
                      </div>
                    </div>
                    {res.specialRequests && (
                      <div style={{ fontSize: '0.82rem', color: '#7a6353', maxWidth: 300 }}>
                        “{res.specialRequests}”
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="login-section">
      <div className="container">
        <div className="login-card">
          <div className="login-visual">
            <img src="/images/private-dining.jpg" alt="Candlelit table at The Royal Kitchen" />
            <div className="login-visual__overlay" aria-hidden="true" />
            <div className="login-visual__content">
              <span className="eyebrow eyebrow--light eyebrow--left">Guest Privileges</span>
              <h2>
                Return to Your <span className="italic-gold-light">Table</span>
              </h2>
              <p>
                Sign in to view upcoming reservations, manage seating preferences, and unlock
                invitations to private tasting evenings—or access the restaurant Admin Dashboard.
              </p>
            </div>
          </div>

          <div className="login-form-panel">
            <div className="auth-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                className={`auth-tab ${mode === 'login' ? 'auth-tab--active' : ''}`}
                onClick={() => {
                  setMode('login');
                  setErrors({});
                  setAuthError('');
                }}
              >
                Sign In
                {mode === 'login' && (
                  <motion.div layoutId="authTabBar" className="auth-tab__bar" />
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                className={`auth-tab ${mode === 'signup' ? 'auth-tab--active' : ''}`}
                onClick={() => {
                  setMode('signup');
                  setErrors({});
                  setAuthError('');
                }}
              >
                Create Account
                {mode === 'signup' && (
                  <motion.div layoutId="authTabBar" className="auth-tab__bar" />
                )}
              </button>
            </div>

            {authError && <div className="auth-error-banner">{authError}</div>}

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {mode === 'signup' && (
                <>
                  <div className="form-group">
                    <label className="form-label" htmlFor="auth-name">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => handleField('name', e.target.value)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="auth-phone">
                      Phone Number
                    </label>
                    <input
                      id="auth-phone"
                      type="tel"
                      className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                      placeholder="+91 98400 00000"
                      value={form.phone}
                      onChange={(e) => handleField('phone', e.target.value)}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="auth-email">
                  Email Address <span className="req">*</span>
                </label>
                <input
                  id="auth-email"
                  type="email"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  placeholder="guest@royalkitchen.com"
                  value={form.email}
                  onChange={(e) => handleField('email', e.target.value)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="auth-password">
                  Password <span className="req">*</span>
                </label>
                <div className="form-input-wrap">
                  <input
                    id="auth-password"
                    type={showPass ? 'text' : 'password'}
                    className={`form-input ${errors.password ? 'form-input--error' : ''}`}
                    style={{ paddingRight: '2.75rem' }}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(e) => handleField('password', e.target.value)}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPass((prev) => !prev)}
                  >
                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              {mode === 'signup' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="auth-confirm">
                    Confirm Password <span className="req">*</span>
                  </label>
                  <input
                    id="auth-confirm"
                    type={showPass ? 'text' : 'password'}
                    className={`form-input ${errors.confirmPassword ? 'form-input--error' : ''}`}
                    placeholder="Repeat password"
                    value={form.confirmPassword}
                    onChange={(e) => handleField('confirmPassword', e.target.value)}
                  />
                  {errors.confirmPassword && (
                    <span className="form-error">{errors.confirmPassword}</span>
                  )}
                </div>
              )}

              <Button type="submit" variant="gold" size="lg" fullWidth disabled={submitting}>
                {submitting
                  ? 'Please wait...'
                  : mode === 'login'
                  ? 'Sign In to Account'
                  : 'Create Guest Account'}
              </Button>
            </form>

            <div className="demo-box">
              <div className="demo-box__title">Quick Demo Access</div>
              <div className="demo-box__buttons">
                <Button
                  variant="outline"
                  size="sm"
                  icon={<User size={14} />}
                  onClick={() => handleDemoFill('guest')}
                >
                  Fill Guest Demo
                </Button>
                <Button
                  variant="dark"
                  size="sm"
                  icon={<ShieldCheck size={14} />}
                  onClick={() => handleDemoFill('admin')}
                >
                  Fill Admin Demo
                </Button>
              </div>
              <p style={{ fontSize: '0.76rem', color: '#7a6353', marginTop: '0.6rem' }}>
                Guest: <code>guest@royalkitchen.com</code> • Admin:{' '}
                <code>admin@royalkitchen.com</code> • Password: <code>password123</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
