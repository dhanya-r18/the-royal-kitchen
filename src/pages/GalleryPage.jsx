import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import ReservationCTA from '../components/home/ReservationCTA';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';
import './GalleryPage.css';

export default function GalleryPage() {
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const items = useMemo(
    () =>
      category === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === category),
    [category]
  );

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  const goPrev = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  const goNext = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, goPrev, goNext]);

  return (
    <>
      <PageHero
        eyebrow="Visual Chronicle"
        title={
          <>
            The Food & Ambiance <span className="italic-gold-light">Gallery</span>
          </>
        }
        subtitle="A curated glimpse inside our candlelit dining hall, antique brass serveware, and signature dishes plated fresh each evening."
        image="/images/private-dining.jpg"
        breadcrumb="Gallery"
      />

      <section className="section section-cream">
        <div className="container">
          <div className="gallery-filters" role="tablist" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`gallery-tab ${category === cat ? 'gallery-tab--active' : ''}`}
                onClick={() => {
                  setCategory(cat);
                  setLightboxIdx(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="gallery-grid">
            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className={`gallery-card ${
                    category === 'All' && item.span === 'wide' ? 'gallery-card--wide' : ''
                  }`}
                  onClick={() => setLightboxIdx(idx)}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${item.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIdx(idx);
                    }
                  }}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <figcaption className="gallery-card__overlay">
                    <span className="gallery-card__zoom" aria-hidden="true">
                      <Expand size={15} />
                    </span>
                    <span className="gallery-card__cat">{item.category}</span>
                    <h3 className="gallery-card__title">{item.title}</h3>
                    <p className="gallery-card__caption">{item.caption}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ReservationCTA />

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close lightbox"
              onClick={() => setLightboxIdx(null)}
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-nav--prev"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={activeItem.id}
              className="lightbox-inner"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-img-wrap">
                <img src={activeItem.image} alt={activeItem.title} />
              </div>
              <div className="lightbox-meta">
                <div>
                  <span className="gallery-card__cat">{activeItem.category}</span>
                  <h3>{activeItem.title}</h3>
                  <p>{activeItem.caption}</p>
                </div>
                <span className="lightbox-counter">
                  {lightboxIdx + 1} / {items.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              className="lightbox-nav lightbox-nav--next"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
