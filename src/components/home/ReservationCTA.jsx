import { Calendar, Clock, Phone, Sparkles } from 'lucide-react';
import Button from '../common/Button';
import OrnamentDivider from '../common/OrnamentDivider';
import Reveal from '../common/Reveal';
import { RESTAURANT_INFO } from '../../data/seedData';

export default function ReservationCTA() {
  return (
    <section className="reserve-cta">
      <img
        src="/images/private-dining.jpg"
        alt="Intimate candlelit private dining suite"
        className="reserve-cta__bg"
        loading="lazy"
      />
      <div className="reserve-cta__overlay" aria-hidden="true" />

      <Reveal className="reserve-cta__content">
        <span className="eyebrow eyebrow--light">Reserve Your Evening</span>
        <h2 className="reserve-cta__title">
          Your Table Awaits Beneath the <span className="italic-gold-light">Chandeliers</span>
        </h2>
        <OrnamentDivider light />
        <p className="reserve-cta__text">
          Whether planning an intimate dinner for two, a cherished anniversary, or a private
          banquet suite, our dining concierge will ensure every detail unfolds seamlessly.
        </p>

        <div className="hero__actions">
          <Button
            to="/reservations"
            variant="gold"
            size="lg"
            icon={<Calendar size={16} />}
          >
            Book a Table Now
          </Button>
          <Button to="/contact" variant="outline-light" size="lg">
            Private Dining Inquiry
          </Button>
        </div>

        <div className="reserve-cta__meta">
          <span>
            <Clock size={15} /> Lunch 12–3:30 PM • Dinner 7–11 PM
          </span>
          <span>
            <Phone size={15} /> {RESTAURANT_INFO.phone}
          </span>
          <span>
            <Sparkles size={15} /> Smart-Elegant Attire
          </span>
        </div>
      </Reveal>
    </section>
  );
}
