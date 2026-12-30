import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import Button from '../common/Button';
import OrnamentDivider from '../common/OrnamentDivider';

export default function HeroSection() {
  return (
    <section className="hero">
      <motion.img
        src="/images/hero-dining.jpg"
        alt="The Royal Kitchen candlelit luxury dining room"
        className="hero__media"
        initial={{ scale: 1.09 }}
        animate={{ scale: 1.01 }}
        transition={{ duration: 10, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__frame" aria-hidden="true" />

      <div className="hero__content">
        <motion.span
          className="eyebrow eyebrow--light"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          Est. 1998 • Fine Dining Heritage
        </motion.span>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          Where Timeless Elegance Meets{' '}
          <span className="italic-gold-light">Royal Flavor</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          <OrnamentDivider light />
        </motion.div>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          An intimate celebration of Royal South Indian coastal wisdom, slow-simmered
          North Indian artistry, and Imperial Chinese wok mastery—served beneath warm
          antique brass chandeliers.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button
            to="/reservations"
            variant="gold"
            size="lg"
            icon={<Calendar size={16} />}
          >
            Reserve a Table
          </Button>
          <Button
            to="/menu"
            variant="outline-light"
            size="lg"
            iconRight={<ArrowRight size={16} />}
          >
            Explore the Menu
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.82 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <span>Scroll</span>
        <motion.span
          className="hero__scroll-line"
          animate={{ scaleY: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
