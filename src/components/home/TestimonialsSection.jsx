import { Quote, Star } from 'lucide-react';
import Badge from '../common/Badge';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { TESTIMONIALS } from '../../data/testimonialsData';

export default function TestimonialsSection() {
  return (
    <section className="section section-cream">
      <div className="container">
        <SectionHeader
          eyebrow="Guest Impressions"
          title={
            <>
              Words from Our <span className="italic-gold">Distinguished</span> Guests
            </>
          }
          subtitle="Stories shared over candlelit dinners, family milestones, and unforgettable tastings at The Royal Kitchen."
        />

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 2) * 0.1}>
              <article className="testimonial-card">
                <Quote size={44} className="testimonial-card__quote-icon" />
                <div className="testimonial-card__stars" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-card__text">“{item.quote}”</p>
                <div className="testimonial-card__author">
                  <div>
                    <div className="testimonial-card__name">{item.name}</div>
                    <div className="testimonial-card__meta">
                      {item.role} • {item.date}
                    </div>
                  </div>
                  <Badge variant="gold">{item.occasion}</Badge>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
