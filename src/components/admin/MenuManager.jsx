import { useState } from 'react';
import {
  Check,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import Badge, { DietMark } from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatters';

const IMAGE_PRESETS = [
  { label: 'Masala Dosa', value: '/images/south-dosa.jpg' },
  { label: 'Malabar Curry', value: '/images/south-curry.jpg' },
  { label: 'Ghee Podi Idli', value: '/images/south-idli.jpg' },
  { label: 'Butter Chicken', value: '/images/north-butter-chicken.jpg' },
  { label: 'Dum Biryani', value: '/images/north-biryani.jpg' },
  { label: 'Steamed Dim Sum', value: '/images/chinese-dimsum.jpg' },
  { label: 'Gulab Jamun', value: '/images/dessert-gulab.jpg' },
  { label: 'Chocolate Tart', value: '/images/dessert-chocolate.jpg' },
  { label: 'Royal Mocktail / Chai', value: '/images/bev-masala-chai.jpg' },
];

const BLANK_DISH = {
  name: '',
  cuisine: 'South Indian',
  course: 'Main Course',
  price: 450,
  isVeg: true,
  spiceLevel: 1,
  isPopular: false,
  isSpecial: false,
  available: true,
  image: '/images/north-butter-chicken.jpg',
  shortDesc: '',
  ingredients: '',
  pairing: '',
  allergens: 'None',
};

export default function MenuManager() {
  const { menuItems, addMenuItem, updateMenuItem, toggleDishAvailability, deleteMenuItem } =
    useData();
  const { addToast } = useToast();

  const [query, setQuery] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(BLANK_DISH);

  const filtered = menuItems.filter((item) => {
    if (cuisineFilter !== 'All' && item.cuisine !== cuisineFilter) return false;
    if (query.trim()) {
      const hay = `${item.name} ${item.cuisine} ${item.course}`.toLowerCase();
      if (!hay.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });

  const openAdd = () => {
    setEditingId(null);
    setDraft(BLANK_DISH);
    setModalOpen(true);
  };

  const openEdit = (dish) => {
    setEditingId(dish.id);
    setDraft({
      ...dish,
      ingredients: Array.isArray(dish.ingredients) ? dish.ingredients.join(', ') : '',
    });
    setModalOpen(true);
  };

  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.price) {
      addToast({
        type: 'error',
        title: 'Missing Fields',
        message: 'Dish name and price are required.',
      });
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await updateMenuItem(editingId, draft);
        addToast({ type: 'success', title: 'Dish Updated', message: `${draft.name} saved to database.` });
      } else {
        await addMenuItem(draft);
        addToast({ type: 'success', title: 'Dish Added', message: `${draft.name} added to menu.` });
      }
      setModalOpen(false);
    } catch (err) {
      addToast({ type: 'error', title: 'Save Failed', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel__header">
        <div>
          <h2>Menu Management</h2>
          <p style={{ fontSize: '0.84rem' }}>
            Changes sync immediately to the live Food Menu and Home Page.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#7a6353',
              }}
            />
            <input
              type="text"
              className="form-input"
              style={{ padding: '0.52rem 0.85rem 0.52rem 2.1rem', width: 210, fontSize: '0.85rem' }}
              placeholder="Search dishes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            style={{ width: 'auto', padding: '0.52rem 0.85rem', fontSize: '0.85rem' }}
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
          >
            <option value="All">All Cuisines</option>
            <option value="South Indian">South Indian</option>
            <option value="North Indian">North Indian</option>
            <option value="Chinese">Chinese</option>
          </select>

          <Button variant="gold" size="sm" icon={<Plus size={15} />} onClick={openAdd}>
            Add Dish
          </Button>
        </div>
      </div>

      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ minWidth: 260 }}>Dish</th>
              <th style={{ whiteSpace: 'nowrap' }}>Cuisine</th>
              <th style={{ whiteSpace: 'nowrap' }}>Course</th>
              <th style={{ whiteSpace: 'nowrap' }}>Price</th>
              <th style={{ whiteSpace: 'nowrap' }}>Status</th>
              <th style={{ whiteSpace: 'nowrap', minWidth: 130 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((dish) => (
              <tr key={dish.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img src={dish.image} alt="" className="admin-table__thumb" />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
                        <DietMark isVeg={dish.isVeg} />
                        <span>{dish.name}</span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#7a6353' }}>
                        {dish.isPopular ? 'Popular • ' : ''}
                        {dish.isSpecial ? "Chef's Special" : 'Standard'}
                      </div>
                    </div>
                  </div>
                </td>
                <td>{dish.cuisine}</td>
                <td>{dish.course}</td>
                <td style={{ fontWeight: 600 }}>{formatCurrency(dish.price)}</td>
                <td>
                  <Badge variant={dish.available ? 'success' : 'neutral'}>
                    {dish.available ? 'Available' : 'Hidden'}
                  </Badge>
                </td>
                <td>
                  <div className="admin-actions-row">
                    <button
                      type="button"
                      className="icon-btn"
                      title={dish.available ? 'Hide from menu' : 'Show on menu'}
                      onClick={async () => {
                        try {
                          await toggleDishAvailability(dish.id);
                          addToast({
                            type: 'info',
                            title: 'Availability Updated',
                            message: `${dish.name} is now ${dish.available ? 'hidden' : 'live'}.`,
                          });
                        } catch (err) {
                          addToast({ type: 'error', title: 'Update Failed', message: err.message });
                        }
                      }}
                    >
                      {dish.available ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      title="Edit dish"
                      onClick={() => openEdit(dish)}
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn--danger"
                      title="Delete dish"
                      onClick={async () => {
                        try {
                          await deleteMenuItem(dish.id);
                          addToast({
                            type: 'info',
                            title: 'Dish Removed',
                            message: `${dish.name} was deleted from the menu.`,
                          });
                        } catch (err) {
                          addToast({ type: 'error', title: 'Delete Failed', message: err.message });
                        }
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Dish Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} label="Manage Dish">
        <form onSubmit={handleSave} style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1.25rem' }}>
            {editingId ? 'Edit Menu Dish' : 'Add New Menu Dish'}
          </h2>
          <div className="form-grid">
            <div className="form-group form-group--full">
              <label className="form-label">Dish Name *</label>
              <input
                type="text"
                className="form-input"
                value={draft.name}
                onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Royal Saffron Korma"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Cuisine</label>
              <select
                className="form-select"
                value={draft.cuisine}
                onChange={(e) => setDraft((p) => ({ ...p, cuisine: e.target.value }))}
              >
                <option value="South Indian">South Indian</option>
                <option value="North Indian">North Indian</option>
                <option value="Chinese">Chinese</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Course</label>
              <select
                className="form-select"
                value={draft.course}
                onChange={(e) => setDraft((p) => ({ ...p, course: e.target.value }))}
              >
                <option value="Starters">Starters</option>
                <option value="Main Course">Main Course</option>
                <option value="Desserts">Desserts</option>
                <option value="Beverages">Beverages</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input
                type="number"
                min="50"
                className="form-input"
                value={draft.price}
                onChange={(e) => setDraft((p) => ({ ...p, price: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Photography Preset</label>
              <select
                className="form-select"
                value={draft.image}
                onChange={(e) => setDraft((p) => ({ ...p, image: e.target.value }))}
              >
                {IMAGE_PRESETS.map((img) => (
                  <option key={img.value} value={img.value}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Dietary Type</label>
              <select
                className="form-select"
                value={draft.isVeg ? 'veg' : 'nonveg'}
                onChange={(e) => setDraft((p) => ({ ...p, isVeg: e.target.value === 'veg' }))}
              >
                <option value="veg">Vegetarian</option>
                <option value="nonveg">Non-Vegetarian</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Spice Level (0–3)</label>
              <select
                className="form-select"
                value={draft.spiceLevel}
                onChange={(e) => setDraft((p) => ({ ...p, spiceLevel: Number(e.target.value) }))}
              >
                <option value={0}>0 — Mild / Sweet</option>
                <option value={1}>1 — Gentle Warmth</option>
                <option value={2}>2 — Medium Spiced</option>
                <option value={3}>3 — Bold / Fiery</option>
              </select>
            </div>

            <div className="form-group form-group--full">
              <label className="form-label">Short Description</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 80 }}
                value={draft.shortDesc}
                onChange={(e) => setDraft((p) => ({ ...p, shortDesc: e.target.value }))}
                placeholder="Describe flavors, preparation, and garnish..."
              />
            </div>

            <div className="form-group form-group--full">
              <label className="form-label">Key Ingredients (comma-separated)</label>
              <input
                type="text"
                className="form-input"
                value={draft.ingredients}
                onChange={(e) => setDraft((p) => ({ ...p, ingredients: e.target.value }))}
                placeholder="Aged Basmati, Saffron, Cardamom"
              />
            </div>

            <div className="form-group form-group--full" style={{ flexDirection: 'row', gap: '1.5rem', flexWrap: 'wrap' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={draft.isPopular}
                  onChange={(e) => setDraft((p) => ({ ...p, isPopular: e.target.checked }))}
                />
                Feature on Home (Popular)
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={draft.isSpecial}
                  onChange={(e) => setDraft((p) => ({ ...p, isSpecial: e.target.checked }))}
                />
                Mark as Chef’s Special
              </label>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.75rem' }}>
            <Button variant="outline" icon={<X size={15} />} onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" icon={<Check size={15} />} disabled={saving}>
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Dish'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
