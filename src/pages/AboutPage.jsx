import { Award, Flame, HeartHandshake, Leaf } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import OrnamentDivider from '../components/common/OrnamentDivider';
import Reveal from '../components/common/Reveal';
import SectionHeader from '../components/common/SectionHeader';
import ReservationCTA from '../components/home/ReservationCTA';
import './AboutPage.css';

const MILESTONES = [
  {
    year: '1998',
    title: 'The First Dining Hall',
    desc: 'Founded with just fourteen teak tables and a single clay tandoor on Heritage Palace Road, bringing heirloom North and South Indian recipes together.',
  },
  {
    year: '2006',
    title: 'The Imperial Wok Atelier',
    desc: 'Expanded our kitchens to include a dedicated Cantonese and Indo-Chinese culinary wing led by wok artisans trained in classic flame control.',
  },
  {
    year: '2015',
    title: 'Heritage Restoration',
    desc: 'Hand-carved teak arches, bespoke brass chandeliers, and our intimate Mahogany Private Dining Suite were inaugurated for celebratory gatherings.',
  },
  {
    year: '2026',
    title: 'A Modern Classic',
    desc: 'Honored for nearly three decades of unwavering hospitality, uniting seasonal coastal produce, hand-ground spices, and gracious modern service.',
  },
];

const VALUES = [
  {
    icon: Leaf,
    title: 'Heirloom Ingredients',
    desc: 'Single-estate coffees, aged basmati, cold-pressed oils, and farm-direct produce selected daily.',
  },
  {
    icon: Flame,
    title: 'Authentic Technique',
    desc: 'Slow copper-vessel simmering, glowing clay embers, and seasoned cast-iron wok mastery.',
  },
  {
    icon: HeartHandshake,
    title: 'Gracious Hospitality',
    desc: 'Every guest is welcomed like family—attentive pacing, thoughtful guidance, zero haste.',
  },
  {
    icon: Award,
    title: 'Timeless Presentation',
    desc: 'Served on hammered brass, antique copper, and ivory porcelain honoring classic heritage dining.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Heritage"
        title={
          <>
            Three Traditions, One <span className="italic-gold-light">Royal Table</span>
          </>
        }
        subtitle="For nearly three decades, The Royal Kitchen has celebrated the warmth of Indian hospitality and the artistry of classic Asian kitchens."
        image="/images/about-interior.jpg"
        breadcrumb="About Us"
      />

      {/* Founding Story */}
      <section className="section section-cream">
        <div className="container">
          <div className="about-story-grid">
            <Reveal className="about-story-copy">
              <span className="eyebrow eyebrow--left">Our Philosophy</span>
              <h2 style={{ marginTop: '0.85rem' }}>
                Crafted for Lingering <span className="italic-gold">Evenings</span>
              </h2>
              <OrnamentDivider align="left" />
              <p>
                When The Royal Kitchen first opened its heavy teak doors in 1998, our ambition
                was remarkably simple: build a restaurant where the richness of tradition feels
                effortlessly welcoming rather than distant.
              </p>
              <p>
                Instead of choosing a single regional lane, our founders brought together master
                cooks from Tamil coastal homes, royal Old Delhi kitchens, and classic Chinese
                banquet halls. Today, families and travelers gather around one table to share
                golden ghee roast dosas alongside saffron dum biryani and delicate steamed dim sum.
              </p>
              <p>
                Every spice blend is roasted in-house at dawn, every dessert finished with restraint
                and perfume, and every reservation prepared with personal attention to your occasion.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="framed-image about-story-image">
              <img
                src="/images/private-dining.jpg"
                alt="Candlelit private dining suite at The Royal Kitchen"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section section-linen">
        <div className="container">
          <SectionHeader
            eyebrow="Our Pillars"
            title={
              <>
                Standards That <span className="italic-gold">Endure</span>
              </>
            }
            subtitle="Every course leaving our kitchen honors four quiet promises we have kept since our very first dinner service."
          />

          <div className="values-grid">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.08}>
                  <div className="value-card">
                    <div className="value-card__icon">
                      <Icon size={24} />
                    </div>
                    <h3>{val.title}</h3>
                    <p>{val.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Heritage Timeline */}
      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            dark
            eyebrow="Chronicle"
            title={
              <>
                Nearly Three <span className="italic-gold-light">Decades</span> of Hospitality
              </>
            }
            subtitle="Key chapters that shaped the architecture, flavors, and spirit of The Royal Kitchen."
          />

          <div className="timeline">
            {MILESTONES.map((item, idx) => (
              <Reveal key={item.year} delay={idx * 0.1} className="timeline-item">
                <span className="timeline-item__dot" aria-hidden="true" />
                <div className="timeline-item__year">{item.year}</div>
                <h3 className="timeline-item__title">{item.title}</h3>
                <p className="timeline-item__desc">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Culinary Leadership */}
      <section className="section section-cream">
        <div className="container">
          <div className="chefs-grid">
            <Reveal className="chef-portrait">
              <img
                src="/images/spices-craft.jpg"
                alt="Hand-selected whole Indian spices and brass mortar from the chef's pantry"
              />
              <div className="chef-portrait__caption">
                <div className="chef-portrait__name">Chef Raghavendra Rao</div>
                <div className="chef-portrait__role">Executive Culinary Director</div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <span className="eyebrow eyebrow--left">The Masters Behind the Flame</span>
              <h2 style={{ marginTop: '0.85rem' }}>
                Guided by <span className="italic-gold">Artisans</span> of Taste
              </h2>
              <OrnamentDivider align="left" />
              <p>
                Our brigade unites generational intuition with disciplined classical training.
                Each kitchen wing is led by a dedicated specialist safeguarding authenticity
                in every simmer, roast, and fold.
              </p>

              <div className="team-list">
                <div className="team-member">
                  <h4>Chef Meenakshi Sundaram</h4>
                  <div className="team-member__role">Head of Royal South Indian Kitchen</div>
                  <p>Guardian of our fermented batter recipes, coastal moilee infusions, and hand-roasted Chettinad spice blends.</p>
                </div>
                <div className="team-member">
                  <h4>Ustad Farhan Qureshi</h4>
                  <div className="team-member__role">Master of Tandoor & Dum</div>
                  <p>Twenty-two years overseeing our copper-handi dum biryanis, velvety makhani gravies, and charcoal ember skewers.</p>
                </div>
                <div className="team-member">
                  <h4>Chef Mei-Ling Chen</h4>
                  <div className="team-member__role">Imperial Wok & Dim Sum Chef</div>
                  <p>Renowned for delicate crystal dumplings, balanced chili crisp oils, and smoky high-flame wok dishes.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}
