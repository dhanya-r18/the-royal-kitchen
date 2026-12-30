import { ArrowRight, Flame } from 'lucide-react';
import { DietMark } from '../common/Badge';
import Button from '../common/Button';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { formatCurrency } from '../../utils/formatters';

export default function PopularDishes({ dishes = [], onSelectDish }) {
  const popular = dishes.filter((d) => d.isPopular && d.available).slice(0, 6);

  return (
    <section className="section section-linen">
      <div className="container">
        <SectionHeader
          eyebrow="Signature Plates"
          title={
            <>
              Our Most <span className="italic-gold">Beloved</span> Creations
            </>
          }
          subtitle="Each dish reflects decades of culinary devotion—balanced spice, heirloom ingredients, and thoughtful plating from our South Indian, North Indian, and Chinese kitchens."
        />

        <div className="popular-grid">
          {popular.map((dish, idx) => (
            <Reveal key={dish.id} delay={(idx % 3) * 0.08}>
              <article
                className="dish-card"
                onClick={() => onSelectDish?.(dish)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDish?.(dish);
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
                      <span
                        className="dish-card__spice"
                        title={`Spice level ${dish.spiceLevel} of 3`}
                      >
                        {Array.from({ length: dish.spiceLevel }).map((_, i) => (
                          <Flame key={i} size={13} fill="currentColor" />
                        ))}
                      </span>
                    )}
                  </div>
                  <h3 className="dish-card__title">{dish.name}</h3>
                  <p className="dish-card__desc">{dish.shortDesc}</p>
                  <div className="dish-card__footer">
                    <span>Chef’s Recommendation</span>
                    <span>
                      Details <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="popular-cta">
          <Button to="/menu" variant="dark" size="lg" iconRight={<ArrowRight size={16} />}>
            View Complete Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
