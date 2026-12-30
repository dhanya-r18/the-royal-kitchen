import { Flame } from 'lucide-react';
import Badge, { DietMark } from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';
import { formatCurrency } from '../../utils/formatters';

export default function DishDetailModal({ dish, onClose }) {
  return (
    <Modal isOpen={Boolean(dish)} onClose={onClose} wide label={dish?.name || 'Dish details'}>
      {dish && (
        <div className="dish-modal">
          <div className="dish-modal__media">
            <img src={dish.image} alt={dish.name} />
          </div>
          <div className="dish-modal__body">
            <div className="dish-modal__top">
              <DietMark isVeg={dish.isVeg} />
              <Badge variant="gold">{dish.cuisine}</Badge>
              <Badge variant="neutral">{dish.course}</Badge>
              {dish.isSpecial && <Badge variant="dark">Chef’s Special</Badge>}
            </div>

            <h2 className="dish-modal__title">{dish.name}</h2>
            <div className="dish-modal__price">{formatCurrency(dish.price)}</div>
            <p className="dish-modal__desc">{dish.shortDesc}</p>

            {dish.ingredients?.length > 0 && (
              <>
                <div className="dish-modal__section-label">Key Ingredients</div>
                <div className="dish-modal__chips">
                  {dish.ingredients.map((ing) => (
                    <span key={ing} className="dish-modal__chip">
                      {ing}
                    </span>
                  ))}
                </div>
              </>
            )}

            <div className="dish-modal__info-row">
              <div>
                <div className="dish-modal__section-label" style={{ marginBottom: 4 }}>
                  Recommended Pairing
                </div>
                <div>{dish.pairing || 'Ask your server for curated pairings'}</div>
              </div>
              <div>
                <div className="dish-modal__section-label" style={{ marginBottom: 4 }}>
                  Heat & Allergens
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {dish.spiceLevel > 0 ? (
                    <span style={{ display: 'inline-flex', color: '#8b2635' }}>
                      {Array.from({ length: dish.spiceLevel }).map((_, i) => (
                        <Flame key={i} size={13} fill="currentColor" />
                      ))}
                    </span>
                  ) : (
                    <span>Mild</span>
                  )}
                  <span style={{ color: '#7a6353' }}>• {dish.allergens || 'None noted'}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto', flexWrap: 'wrap' }}>
              <Button to="/reservations" variant="gold" onClick={onClose}>
                Reserve to Dine
              </Button>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
