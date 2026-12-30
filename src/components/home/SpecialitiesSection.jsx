import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flame, Sparkles } from 'lucide-react';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';

const SPECIALITIES = [
  {
    roman: 'I',
    title: 'Royal South Indian',
    cuisineParam: 'South Indian',
    image: '/images/south-dosa.jpg',
    description:
      'Golden ghee roast dosas, coastal Malabar moilee with lacy appams, and aromatic Chettinad pepper roasts rooted in heirloom southern kitchens.',
  },
  {
    roman: 'II',
    title: 'Heritage North Indian',
    cuisineParam: 'North Indian',
    image: '/images/north-butter-chicken.jpg',
    description:
      'Velvety makhani gravies, charcoal-kissed tandoor skewers, and sealed copper-handi dum biryanis infused with Kashmiri saffron.',
  },
  {
    roman: 'III',
    title: 'Imperial Chinese',
    cuisineParam: 'Chinese',
    image: '/images/chinese-dimsum.jpg',
    description:
      'Hand-pleated bamboo dim sum, smoky wok-tossed Hakka noodles, and crispy amber-glazed Indo-Chinese starters balanced to perfection.',
  },
  {
    roman: 'IV',
    title: 'Desserts & Elixirs',
    cuisineParam: 'All',
    courseParam: 'Desserts',
    image: '/images/dessert-gulab.jpg',
    description:
      'Gold-leaf chocolate ganache, rose-saffron gulab jamun, brass-poured masala chai, and botanical zero-proof royal mocktails.',
  },
];

export default function SpecialitiesSection() {
  return (
    <section className="section specialities-section">
      <div className="container">
        <SectionHeader
          dark
          eyebrow="Culinary Pillars"
          title={
            <>
              Our House <span className="italic-gold-light">Specialities</span>
            </>
          }
          subtitle="Four distinct culinary ateliers working in quiet harmony under one roof, honoring authentic technique while welcoming every palate at your table."
        />

        <div className="specialities-grid">
          {SPECIALITIES.map((spec, idx) => {
            const target = spec.courseParam
              ? `/menu?course=${encodeURIComponent(spec.courseParam)}`
              : `/menu?cuisine=${encodeURIComponent(spec.cuisineParam)}`;

            return (
              <Reveal key={spec.roman} delay={idx * 0.08}>
                <article className="speciality-card">
                  <div className="speciality-card__img-wrap">
                    <img src={spec.image} alt={spec.title} loading="lazy" />
                    <span className="speciality-card__roman">{spec.roman}</span>
                  </div>
                  <div className="speciality-card__body">
                    <h3>{spec.title}</h3>
                    <p>{spec.description}</p>
                    <Link to={target} className="speciality-card__link">
                      Explore Selection <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="craft-strip" delay={0.15}>
          <div className="craft-item">
            <div className="craft-item__icon">
              <Flame size={21} />
            </div>
            <div>
              <h4>Live Clay Tandoor & Wok</h4>
              <p>Seasoned charcoal ovens and roaring cast-iron woks impart authentic smokiness to every order.</p>
            </div>
          </div>
          <div className="craft-item">
            <div className="craft-item__icon">
              <Sparkles size={21} />
            </div>
            <div>
              <h4>Daily Hand-Roasted Spices</h4>
              <p>Whole saffron, green cardamom, and Tellicherry pepper ground fresh every morning for peak aroma.</p>
            </div>
          </div>
          <div className="craft-item">
            <div className="craft-item__icon">
              <Award size={21} />
            </div>
            <div>
              <h4>Gracious Tableside Service</h4>
              <p>Attentive, unhurried hospitality designed for intimate dinners, celebrations, and royal banquets.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
