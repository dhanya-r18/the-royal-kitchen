import { Router } from 'express';
import { db, mapMenuRow } from '../db.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

// GET /api/menu (Public — supports optional cuisine, course, available filters)
router.get('/', (req, res) => {
  const { cuisine, course, available } = req.query;
  const conditions = [];
  const params = [];

  if (cuisine && cuisine !== 'All') {
    conditions.push('cuisine = ?');
    params.push(String(cuisine));
  }
  if (course && course !== 'All') {
    conditions.push('course = ?');
    params.push(String(course));
  }
  if (available === 'true') {
    conditions.push('available = 1');
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM menu_items ${where} ORDER BY created_at DESC, rowid ASC`)
    .all(...params);

  return res.json({ items: rows.map(mapMenuRow) });
});

// POST /api/menu (Admin only)
router.post('/', requireAdmin, (req, res) => {
  const {
    name,
    cuisine = 'South Indian',
    course = 'Main Course',
    price,
    isVeg = true,
    spiceLevel = 1,
    isPopular = false,
    isSpecial = false,
    available = true,
    image = '/images/north-butter-chicken.jpg',
    shortDesc = '',
    ingredients = [],
    pairing = '',
    allergens = 'None',
  } = req.body || {};

  if (!name?.trim() || !Number(price) || Number(price) <= 0) {
    return res.status(400).json({ error: 'Dish name and a valid positive price are required.' });
  }

  const parsedIngredients = Array.isArray(ingredients)
    ? ingredients
    : String(ingredients || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  const id = `dish-${Date.now()}`;
  db.prepare(`
    INSERT INTO menu_items (
      id, name, cuisine, course, price, is_veg, spice_level,
      is_popular, is_special, available, image, short_desc,
      ingredients_json, pairing, allergens
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    name.trim(),
    cuisine,
    course,
    Number(price),
    isVeg ? 1 : 0,
    Number(spiceLevel ?? 1),
    isPopular ? 1 : 0,
    isSpecial ? 1 : 0,
    available ? 1 : 0,
    image || '/images/north-butter-chicken.jpg',
    String(shortDesc || '').trim(),
    JSON.stringify(parsedIngredients),
    String(pairing || '').trim(),
    String(allergens || 'None').trim()
  );

  const created = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(id);
  return res.status(201).json({ item: mapMenuRow(created) });
});

// PUT /api/menu/:id (Admin only)
router.put('/:id', requireAdmin, (req, res) => {
  const existing = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Dish not found.' });
  }

  const body = req.body || {};
  const parsedIngredients =
    body.ingredients === undefined
      ? existing.ingredients_json
      : JSON.stringify(
          Array.isArray(body.ingredients)
            ? body.ingredients
            : String(body.ingredients || '')
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean)
        );

  db.prepare(`
    UPDATE menu_items
    SET name = ?, cuisine = ?, course = ?, price = ?, is_veg = ?,
        spice_level = ?, is_popular = ?, is_special = ?, available = ?,
        image = ?, short_desc = ?, ingredients_json = ?, pairing = ?, allergens = ?
    WHERE id = ?
  `).run(
    body.name !== undefined ? String(body.name).trim() : existing.name,
    body.cuisine !== undefined ? body.cuisine : existing.cuisine,
    body.course !== undefined ? body.course : existing.course,
    body.price !== undefined ? Number(body.price) : existing.price,
    body.isVeg !== undefined ? (body.isVeg ? 1 : 0) : existing.is_veg,
    body.spiceLevel !== undefined ? Number(body.spiceLevel) : existing.spice_level,
    body.isPopular !== undefined ? (body.isPopular ? 1 : 0) : existing.is_popular,
    body.isSpecial !== undefined ? (body.isSpecial ? 1 : 0) : existing.is_special,
    body.available !== undefined ? (body.available ? 1 : 0) : existing.available,
    body.image !== undefined ? body.image : existing.image,
    body.shortDesc !== undefined ? String(body.shortDesc).trim() : existing.short_desc,
    parsedIngredients,
    body.pairing !== undefined ? String(body.pairing).trim() : existing.pairing,
    body.allergens !== undefined ? String(body.allergens).trim() : existing.allergens,
    req.params.id
  );

  const updated = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(req.params.id);
  return res.json({ item: mapMenuRow(updated) });
});

// PATCH /api/menu/:id/availability (Admin only)
router.patch('/:id/availability', requireAdmin, (req, res) => {
  const existing = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Dish not found.' });
  }
  const nextVal = existing.available ? 0 : 1;
  db.prepare('UPDATE menu_items SET available = ? WHERE id = ?').run(nextVal, req.params.id);
  const updated = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(req.params.id);
  return res.json({ item: mapMenuRow(updated) });
});

// DELETE /api/menu/:id (Admin only)
router.delete('/:id', requireAdmin, (req, res) => {
  const result = db.prepare('DELETE FROM menu_items WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Dish not found.' });
  }
  return res.json({ deleted: true, id: req.params.id });
});

export default router;
