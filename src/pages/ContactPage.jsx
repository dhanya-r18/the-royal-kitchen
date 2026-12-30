import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Clock, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import Button from '../components/common/Button';
import OrnamentDivider from '../components/common/OrnamentDivider';
import SectionHeader from '../components/common/SectionHeader';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { RESTAURANT_INFO } from '../data/seedData';
import { validateContact } from '../utils/validators';
import './ContactPage.css';

const FAQS = [
  {
    q: 'Do you offer private dining for celebrations or corporate dinners?',
    a: 'Yes. Our Mahogany Private Dining Suite accommodates up to 24 seated guests with customized multi-course tasting menus, dedicated service, and floral or cake arrangements upon request.',
  },
  {
    q: 'Is valet parking available for guests?',
    a: 'Complimentary valet parking is provided directly at our Heritage Palace Road entrance throughout lunch, high tea, and dinner services.',
  },
  {
    q: 'Can you accommodate vegetarian, Jain, or gluten-free diets?',
    a: 'Certainly. Our South Indian, North Indian, and Chinese kitchens maintain dedicated preparation options for vegetarian, Jain, nut-free, and gluten-free preferences. Simply note them in your reservation.',
  },
  {
    q: 'What is the dress code at The Royal Kitchen?',
    a: 'We warmly encourage smart-elegant or classic traditional attire to harmonize with our evening candlelit dining ambiance.',
  },
];

export default function ContactPage() {
  const { createInquiry } = useData();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContact(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    try {
      await createInquiry(form);
      setForm({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
      addToast({
        type: 'success',
        title: 'Message Delivered',
        message: 'Our hospitality concierge will respond within 24 hours.',
      });
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Unable to Send',
        message: err.message || 'Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title={
          <>
            Contact Our <span className="italic-gold-light">Concierge</span>
          </>
        }
        subtitle="Questions regarding private events, dietary requests, gift vouchers, or directions? We would be honored to assist you."
        image="/images/spices-craft.jpg"
        breadcrumb="Contact Us"
      />

      <section className="section section-cream">
        <div className="container">
          <div className="contact-info-grid">
            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <MapPin size={22} />
              </div>
              <h3>Address</h3>
              <p>
                {RESTAURANT_INFO.addressLine1}
                <br />
                {RESTAURANT_INFO.addressLine2}
              </p>
            </div>
            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <Phone size={22} />
              </div>
              <h3>Telephone</h3>
              <p>
                {RESTAURANT_INFO.phone}
                <br />
                {RESTAURANT_INFO.conciergePhone}
              </p>
            </div>
            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <Mail size={22} />
              </div>
              <h3>Electronic Mail</h3>
              <p>{RESTAURANT_INFO.email}</p>
            </div>
            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <Clock size={22} />
              </div>
              <h3>Opening Hours</h3>
              <p>
                Lunch: 12:00 – 3:30 PM
                <br />
                Dinner: 7:00 – 11:00 PM
              </p>
            </div>
          </div>

          <div className="contact-split">
            <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
              <span className="eyebrow eyebrow--left">Direct Correspondence</span>
              <h2 style={{ fontSize: '2.15rem', marginTop: '0.5rem' }}>Write to Us</h2>
              <OrnamentDivider align="left" />

              <div className="form-grid" style={{ marginTop: '1.5rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="c-name">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="c-email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="c-phone">
                    Phone Number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                    placeholder="+91 98400 00000"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="c-subject">
                    Subject <span className="req">*</span>
                  </label>
                  <select
                    id="c-subject"
                    className="form-select"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Private Dining & Banquet Inquiry">Private Dining & Banquet</option>
                    <option value="Dietary & Allergy Request">Dietary & Allergy Request</option>
                    <option value="Gift Voucher Request">Gift Voucher Request</option>
                    <option value="Guest Feedback">Guest Feedback</option>
                  </select>
                </div>

                <div className="form-group form-group--full">
                  <label className="form-label" htmlFor="c-message">
                    Message <span className="req">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                    placeholder="Tell us how we may prepare for your visit..."
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <div className="form-group form-group--full">
                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    icon={<Send size={15} />}
                    disabled={submitting}
                  >
                    {submitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </div>
            </form>

            <div className="location-panel">
              <img src="/images/about-interior.jpg" alt="Heritage Palace Road entrance" />
              <div className="location-panel__overlay" aria-hidden="true" />
              <div className="location-panel__body">
                <span className="eyebrow eyebrow--light eyebrow--left">Visit Our Flagship</span>
                <h3>Heritage Palace Road, Chennai</h3>
                <p>
                  Nestled in the serene heart of Nungambakkam, surrounded by mature rain trees
                  and illuminated every evening by our signature brass entry lanterns.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <Button
                    href="https://maps.google.com/?q=Nungambakkam+Chennai"
                    target="_blank"
                    rel="noreferrer"
                    variant="gold"
                    size="sm"
                    iconRight={<ExternalLink size={14} />}
                  >
                    Open in Maps
                  </Button>
                  <Button to="/reservations" variant="outline-light" size="sm">
                    Book a Table
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-linen">
        <div className="container">
          <SectionHeader
            eyebrow="Helpful Notes"
            title={
              <>
                Frequently Asked <span className="italic-gold">Questions</span>
              </>
            }
          />

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className="faq-item" key={item.q}>
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        color: '#9a7634',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="faq-item__answer">{item.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
