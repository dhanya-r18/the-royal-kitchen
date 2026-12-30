import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  Minus,
  Phone,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import Button from '../components/common/Button';
import OrnamentDivider from '../components/common/OrnamentDivider';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { RESTAURANT_INFO, SEATING_OPTIONS, TIME_SLOTS } from '../data/seedData';
import { formatDateLong, formatTime12h, getTodayISO } from '../utils/formatters';
import { validateReservation } from '../utils/validators';
import './ReservationPage.css';

export default function ReservationPage() {
  const { currentUser } = useAuth();
  const { createReservation } = useData();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    customerName: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    date: getTodayISO(),
    time: '19:30',
    guests: 2,
    seatingPreference: 'Main Dining Hall',
    specialRequests: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateReservation(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      addToast({
        type: 'error',
        title: 'Please Review Your Details',
        message: 'One or more required fields need your attention.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createReservation(form);
      setConfirmation(booking);
      addToast({
        type: 'success',
        title: 'Reservation Request Received',
        message: `Reference ${booking.refCode} has been saved to our database.`,
      });
      window.scrollTo({ top: 260, behavior: 'smooth' });
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Booking Failed',
        message: err.message || 'Unable to save your reservation right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Table Reservation"
        title={
          <>
            Reserve Your <span className="italic-gold-light">Royal Evening</span>
          </>
        }
        subtitle="Select your preferred dining date, seating window, and party size. Instant reference confirmation is sent directly to our concierge desk."
        image="/images/private-dining.jpg"
        breadcrumb="Reservations"
      />

      <section className="section section-cream">
        <div className="container">
          {confirmation ? (
            <motion.div
              className="confirmation-ticket"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="confirmation-ticket__icon">
                <CheckCircle2 size={32} />
              </div>
              <span className="eyebrow">Table Request Confirmed</span>
              <h2 style={{ marginTop: '0.75rem', fontSize: '2.5rem' }}>
                We Look Forward to <span className="italic-gold">Welcoming You</span>
              </h2>
              <div className="confirmation-ticket__ref">{confirmation.refCode}</div>
              <p style={{ maxWidth: 520, margin: '0 auto 1.75rem' }}>
                Your reservation has been saved and forwarded to our host desk. We hold tables
                for 15 minutes past the scheduled time.
              </p>

              <div className="confirmation-grid">
                <div className="confirmation-grid__item">
                  <span>Guest Name</span>
                  <strong>{confirmation.customerName}</strong>
                </div>
                <div className="confirmation-grid__item">
                  <span>Party Size</span>
                  <strong>
                    {confirmation.guests} {confirmation.guests === 1 ? 'Guest' : 'Guests'}
                  </strong>
                </div>
                <div className="confirmation-grid__item">
                  <span>Date</span>
                  <strong>{formatDateLong(confirmation.date)}</strong>
                </div>
                <div className="confirmation-grid__item">
                  <span>Seating Time</span>
                  <strong>{formatTime12h(confirmation.time)}</strong>
                </div>
                <div className="confirmation-grid__item">
                  <span>Contact Email</span>
                  <strong>{confirmation.email}</strong>
                </div>
                <div className="confirmation-grid__item">
                  <span>Seating Preference</span>
                  <strong>{confirmation.seatingPreference}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Button
                  variant="gold"
                  icon={<Printer size={15} />}
                  onClick={() => window.print()}
                >
                  Print Summary
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setConfirmation(null);
                    setForm((prev) => ({ ...prev, specialRequests: '' }));
                  }}
                >
                  Make Another Reservation
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="reservation-layout">
              {/* Main Form */}
              <form className="reservation-card" onSubmit={handleSubmit} noValidate>
                <div className="reservation-card__header">
                  <span className="eyebrow eyebrow--left">Guest Details & Seating</span>
                  <h2>Book a Table</h2>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="res-name">
                      Full Name <span className="req">*</span>
                    </label>
                    <div className="form-input-wrap">
                      <span className="form-input-icon">
                        <User size={16} />
                      </span>
                      <input
                        id="res-name"
                        type="text"
                        className={`form-input form-input--with-icon ${
                          errors.customerName ? 'form-input--error' : ''
                        }`}
                        placeholder="e.g. Arjun Malhotra"
                        value={form.customerName}
                        onChange={(e) => updateField('customerName', e.target.value)}
                      />
                    </div>
                    {errors.customerName && <span className="form-error">{errors.customerName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="res-email">
                      Email Address <span className="req">*</span>
                    </label>
                    <div className="form-input-wrap">
                      <span className="form-input-icon">
                        <Mail size={16} />
                      </span>
                      <input
                        id="res-email"
                        type="email"
                        className={`form-input form-input--with-icon ${
                          errors.email ? 'form-input--error' : ''
                        }`}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                      />
                    </div>
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="res-phone">
                      Phone Number <span className="req">*</span>
                    </label>
                    <div className="form-input-wrap">
                      <span className="form-input-icon">
                        <Phone size={16} />
                      </span>
                      <input
                        id="res-phone"
                        type="tel"
                        className={`form-input form-input--with-icon ${
                          errors.phone ? 'form-input--error' : ''
                        }`}
                        placeholder="+91 98400 00000"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                      />
                    </div>
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="res-date">
                      Dining Date <span className="req">*</span>
                    </label>
                    <div className="form-input-wrap">
                      <span className="form-input-icon">
                        <Calendar size={16} />
                      </span>
                      <input
                        id="res-date"
                        type="date"
                        min={getTodayISO()}
                        className={`form-input form-input--with-icon ${
                          errors.date ? 'form-input--error' : ''
                        }`}
                        value={form.date}
                        onChange={(e) => updateField('date', e.target.value)}
                      />
                    </div>
                    {errors.date && <span className="form-error">{errors.date}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Number of Guests <span className="req">*</span>
                    </label>
                    <div className="guest-stepper">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        disabled={form.guests <= 1}
                        onClick={() => updateField('guests', Math.max(1, form.guests - 1))}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="guest-stepper__value">
                        <Users size={16} color="#9a7634" />
                        {form.guests} {form.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        disabled={form.guests >= 20}
                        onClick={() => updateField('guests', Math.min(20, form.guests + 1))}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    {form.guests >= 10 && (
                      <span className="form-hint">
                        For 10+ guests, our private suite team will confirm tailored seating.
                      </span>
                    )}
                    {errors.guests && <span className="form-error">{errors.guests}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="res-seating">
                      Seating Preference
                    </label>
                    <select
                      id="res-seating"
                      className="form-select"
                      value={form.seatingPreference}
                      onChange={(e) => updateField('seatingPreference', e.target.value)}
                    >
                      {SEATING_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Time Slots */}
                  <div className="form-group form-group--full slot-section">
                    <label className="form-label">
                      Preferred Seating Time <span className="req">*</span>
                    </label>
                    <div className="slot-group-label">Lunch Service</div>
                    <div className="slot-grid">
                      {TIME_SLOTS.lunch.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`slot-btn ${form.time === slot ? 'slot-btn--active' : ''}`}
                          onClick={() => updateField('time', slot)}
                        >
                          {formatTime12h(slot)}
                        </button>
                      ))}
                    </div>
                    <div className="slot-group-label">Dinner Service</div>
                    <div className="slot-grid">
                      {TIME_SLOTS.dinner.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`slot-btn ${form.time === slot ? 'slot-btn--active' : ''}`}
                          onClick={() => updateField('time', slot)}
                        >
                          {formatTime12h(slot)}
                        </button>
                      ))}
                    </div>
                    {errors.time && <span className="form-error">{errors.time}</span>}
                  </div>

                  <div className="form-group form-group--full">
                    <label className="form-label" htmlFor="res-notes">
                      Occasion or Dietary Requests
                    </label>
                    <textarea
                      id="res-notes"
                      className="form-textarea"
                      placeholder="Anniversary cake, allergies, high chair, mild spice preference..."
                      value={form.specialRequests}
                      onChange={(e) => updateField('specialRequests', e.target.value)}
                    />
                  </div>

                  <div className="form-group form-group--full" style={{ marginTop: '0.5rem' }}>
                    <Button type="submit" variant="gold" size="lg" fullWidth disabled={submitting}>
                      {submitting ? 'Submitting Request...' : 'Confirm Table Reservation'}
                    </Button>
                  </div>
                </div>
              </form>

              {/* Concierge Summary Panel */}
              <aside className="concierge-card">
                <h3>Reservation Summary</h3>
                <p className="concierge-card__subtitle">
                  Live preview of your dining request before confirmation.
                </p>

                <div className="concierge-summary">
                  <div className="concierge-summary__row">
                    <span>Guest</span>
                    <strong>{form.customerName || '—'}</strong>
                  </div>
                  <div className="concierge-summary__row">
                    <span>Date</span>
                    <strong>{form.date ? formatDateLong(form.date) : '—'}</strong>
                  </div>
                  <div className="concierge-summary__row">
                    <span>Time</span>
                    <strong>{form.time ? formatTime12h(form.time) : '—'}</strong>
                  </div>
                  <div className="concierge-summary__row">
                    <span>Party</span>
                    <strong>
                      {form.guests} {form.guests === 1 ? 'Guest' : 'Guests'}
                    </strong>
                  </div>
                  <div className="concierge-summary__row">
                    <span>Area</span>
                    <strong>{form.seatingPreference}</strong>
                  </div>
                </div>

                <OrnamentDivider light align="left" />

                <div style={{ marginTop: '1.35rem' }}>
                  <div className="concierge-perk">
                    <Sparkles size={16} />
                    <span>Complimentary welcome saffron infusion served upon arrival.</span>
                  </div>
                  <div className="concierge-perk">
                    <Clock size={16} />
                    <span>Tables are held graciously for 15 minutes past reservation time.</span>
                  </div>
                  <div className="concierge-perk">
                    <ShieldCheck size={16} />
                    <span>Complimentary valet parking & instant modifications via concierge.</span>
                  </div>
                  <div className="concierge-perk">
                    <Phone size={16} />
                    <span>Direct Desk: {RESTAURANT_INFO.conciergePhone}</span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
