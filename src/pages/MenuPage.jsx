import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Flame, Search, Sparkles, UtensilsCrossed } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import { DietMark } from '../components/common/Badge';
import Button from '../components/common/Button';
import DishDetailModal from '../components/menu/DishDetailModal';
import { useData } from '../context/DataContext';
import { COURSES, CUISINES } from '../data/menuData';
import { formatCurrency } from '../utils/formatters';
import './HomePage.css';
import './MenuPage.css';

export default function MenuPage() {
  const { menuItems } = useData();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCuisine = CUISINES.includes(searchParams.get('cuisine'))
    ? searchParams.get('cuisine')
    : 'All';
  const initialCourse = COURSES.includes(searchParams.get('course'))
    ? searchParams.get('course')
    : 'All';

  const [cuisine, setCuisine] = useState(initialCuisine);
  const [course, setCourse] = useState(initialCourse);
  const [diet, setDiet] = useState('All'); // All | Veg | Non-Veg | Special
  const [query, setQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState(null);

  const handleCuisineChange = (val) => {
    setCuisine(val);
    const next = new URLSearchParams(searchParams);
    if (val === 'All') next.delete('cuisine');
    else next.set('cuisine', val);
    setSearchParams(next, { replace: true });
  };

  const handleCourseChange = (val) => {
    setCourse(val);
    const next = new URLSearchParams(searchParams);
    if (val === 'All') next.delete('course');
    else next.set('course', val);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setCuisine('All');
    setCourse('All');
    setDiet('All');
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  const filteredDishes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (!item.available) return false;
      if (cuisine !== 'All' && item.cuisine !== cuisine) return false;
      if (course !== 'All' && item.course !== course) return false;
      if (diet === 'Veg' && !item.isVeg) return false;
      if (diet === 'Non-Veg' && item.isVeg) return false;
      if (diet === 'Special' && !item.isSpecial) return false;
      if (q) {
        const hay = `${item.name} ${item.cuisine} ${item.course} ${item.shortDesc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [menuItems, cuisine, course, diet, query]);

  return (
    <>
      <PageHero
        eyebrow="The Culinary Repertoire"
        title={
          <>
            Our Royal <span className="italic-gold-light">Food Menu</span>
          </>
        }
        subtitle="Explore timeless South Indian coastal plates, royal North Indian delicacies, and Imperial Chinese wok creations across every course."
        image="/images/north-biryani.jpg"
        breadcrumb="Food Menu"
      />

      <section className="section section-cream">
        <div className="container">
          {/* Controls */}
          <div className="menu-controls">
            <div className="menu-controls__top">
              <div className="menu-search">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search dishes, ingredients, or cuisines..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search menu dishes"
                />
              </div>

              <div className="diet-filters">
                {[
                  { key: 'All', label: 'All Plates' },
                  { key: 'Veg', label: 'Vegetarian', mark: true, veg: true },
                  { key: 'Non-Veg', label: 'Non-Veg', mark: true, veg: false },
                  { key: 'Special', label: "Chef's Special", star: true },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    className={`filter-pill ${diet === opt.key ? 'filter-pill--active' : ''}`}
                    onClick={() => setDiet(opt.key)}
                  >
                    {opt.mark && <DietMark isVeg={opt.veg} />}
                    {opt.star && <Sparkles size={13} />}
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="menu-tabs-group">
              <div>
                <div className="menu-tab-row__label">By Culinary Tradition</div>
                <div className="menu-tabs">
                  {CUISINES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`menu-tab ${cuisine === c ? 'menu-tab--active' : ''}`}
                      onClick={() => handleCuisineChange(c)}
                    >
                      {cuisine === c && (
                        <motion.div
                          layoutId="cuisineTabIndicator"
                          className="menu-tab__indicator"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        />
                      )}
                      <span>{c === 'All' ? 'All Cuisines' : c}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="menu-tab-row__label">By Course</div>
                <div className="menu-tabs">
                  {COURSES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`menu-tab ${course === c ? 'menu-tab--active' : ''}`}
                      onClick={() => handleCourseChange(c)}
                    >
                      {course === c && (
                        <motion.div
                          layoutId="courseTabIndicator"
                          className="menu-tab__indicator"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        />
                      )}
                      <span>{c === 'All' ? 'All Courses' : c}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="menu-results-bar">
            <span>
              Showing <strong style={{ color: '#2a1a12' }}>{filteredDishes.length}</strong>{' '}
              {filteredDishes.length === 1 ? 'dish' : 'dishes'}
              {cuisine !== 'All' ? ` • ${cuisine}` : ''}
              {course !== 'All' ? ` • ${course}` : ''}
            </span>
            {(cuisine !== 'All' || course !== 'All' || diet !== 'All' || query) && (
              <button
                type="button"
                onClick={resetFilters}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#9a7634',
                }}
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Menu Grid */}
          {filteredDishes.length === 0 ? (
            <div className="empty-state">
              <UtensilsCrossed size={38} className="empty-state__icon" />
              <h3>No Matching Dishes</h3>
              <p>Try adjusting your cuisine, course, or dietary filters to explore our full menu.</p>
              <Button variant="gold" onClick={resetFilters}>
                Show All Dishes
              </Button>
            </div>
          ) : (
            <motion.div layout className="menu-grid">
              <AnimatePresence mode="popLayout">
                {filteredDishes.map((dish) => (
                  <motion.article
                    key={dish.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="dish-card"
                    onClick={() => setSelectedDish(dish)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedDish(dish);
                      }
                    }}
                  >
                    <div className="dish-card__image-wrap">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="dish-card__image"
                        loading="lazy"
                      />
                      <span className="dish-card__tag">{dish.course}</span>
                      <span className="dish-card__price-pill">{formatCurrency(dish.price)}</span>
                    </div>

                    <div className="dish-card__body">
                      <div className="dish-card__meta">
                        <span className="dish-card__cuisine">
                          <DietMark isVeg={dish.isVeg} />
                          {dish.cuisine}
                        </span>
                        {dish.spiceLevel > 0 && (
                          <span className="dish-card__spice" title={`Spice level ${dish.spiceLevel}/3`}>
                            {Array.from({ length: dish.spiceLevel }).map((_, i) => (
                              <Flame key={i} size={13} fill="currentColor" />
                            ))}
                          </span>
                        )}
                      </div>

                      <h3 className="dish-card__title">{dish.name}</h3>
                      <p className="dish-card__desc">{dish.shortDesc}</p>

                      <div className="dish-card__footer">
                        <span>{dish.isSpecial ? "Chef's Signature" : 'House Classic'}</span>
                        <span>
                          Inspect <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Chef's Tasting Banner */}
          <div className="tasting-banner">
            <div>
              <span className="eyebrow eyebrow--light eyebrow--left">Seven-Course Experience</span>
              <h3>The Grand Royal Tasting Menu</h3>
              <p>
                Allow Chef Raghavendra Rao to curate a candlelit sequence pairing coastal starters,
                copper-handi mains, delicate dim sum, and gilded desserts. Available nightly by reservation.
              </p>
            </div>
            <Button to="/reservations" variant="gold" size="lg" iconRight={<ArrowRight size={16} />}>
              Reserve Tasting Table
            </Button>
          </div>
        </div>
      </section>

      <DishDetailModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </>
  );
}
