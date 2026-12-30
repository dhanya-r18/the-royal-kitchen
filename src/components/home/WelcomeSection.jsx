import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import OrnamentDivider from '../common/OrnamentDivider';
import Reveal from '../common/Reveal';

export default function WelcomeSection() {
  return (
    <section className="section section-cream">
      <div className="container">
        <div className="welcome-grid">
          <Reveal className="welcome-media" x={-24} y={0}>
            <div className="welcome-media__seal">
              <span className="welcome-media__seal-year">1998</span>
              <span className="welcome-media__seal-label">Heritage</span>
            </div>
            <img
              src="/images/about-interior.jpg"
              alt="Carved teak dining hall inside The Royal Kitchen"
              className="welcome-media__primary"
            />
            <img
              src="/images/spices-craft.jpg"
              alt="Hand-roasted whole Indian spices and antique brass mortar"
              className="welcome-media__secondary"
            />
          </Reveal>

          <Reveal className="welcome-copy" delay={0.12} y={20}>
            <span className="eyebrow eyebrow--left">Welcome to The Royal Kitchen</span>
            <h2 style={{ marginTop: '0.85rem' }}>
              A Legacy of <span className="italic-gold">Warmth</span>, Spice & Ceremony
            </h2>
            <OrnamentDivider align="left" />
            <p>
              Founded in 1998 along Heritage Palace Road, The Royal Kitchen was envisioned
              as a quiet refuge where India’s most celebrated culinary lineages—and the
              refined drama of the Imperial Chinese wok—share a single candlelit table.
            </p>
            <p>
              Each morning begins with sun-dried whole spices ground in brass mortars,
              cultured ghee slow-clarified in copper vessels, and clay tandoors awakened
              for evening service.
            </p>

            <blockquote className="welcome-quote">
              “True luxury at the table is never hurried—it lingers in the aroma of saffron,
              the crackle of curry leaves, and the grace of genuine hospitality.”
            </blockquote>

            <div className="welcome-stats">
              <div>
                <div className="welcome-stat__value">28+</div>
                <div className="welcome-stat__label">Years of Craft</div>
              </div>
              <div>
                <div className="welcome-stat__value">85+</div>
                <div className="welcome-stat__label">Signature Dishes</div>
              </div>
              <div>
                <div className="welcome-stat__value">4.9★</div>
                <div className="welcome-stat__label">Guest Rating</div>
              </div>
            </div>

            <Button to="/about" variant="dark" iconRight={<ArrowRight size={15} />}>
              Discover Our Story
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
