import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import OrnamentDivider from '../common/OrnamentDivider';

export default function PageHero({ eyebrow, title, subtitle, image, breadcrumb }) {
  return (
    <section className="page-hero">
      <img
        src={image || '/images/hero-dining.jpg'}
        alt=""
        className="page-hero__bg"
        aria-hidden="true"
      />
      <div className="page-hero__overlay" aria-hidden="true" />
      <div className="page-hero__frame" aria-hidden="true" />

      <div className="page-hero__content">
        <motion.span
          className="eyebrow eyebrow--light"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          className="page-hero__title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        <OrnamentDivider light />
        {subtitle && (
          <motion.p
            className="page-hero__subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {subtitle}
          </motion.p>
        )}
        {breadcrumb && (
          <motion.div
            className="page-hero__breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <Link to="/">Home</Link>
            <ChevronRight size={13} />
            <span>{breadcrumb}</span>
          </motion.div>
        )}
      </div>
    </section>
  );
}
