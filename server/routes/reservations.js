import { Router } from 'express';
import { db, generateRefCode, getTodayISO, mapReservationRow } from '../db.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = Router();
const ALLOWED_STATUSES = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// POST /api/reservations (Public)
router.post('/', (req, res) => {
  const {
    customerName,
    email,
    phone,
    date,
    time,
    guests,
    seatingPreference = 'Main Dining Hall',
    specialRequests = '',
  } = req.body || {};

  if (!customerName?.trim() || customerName.trim().length < 2) {
    return res.status(400).json({ error: 'Guest full name is required.' });
  }
  if (!email?.trim() || !EMAIL_RE.test(email.trim())) {
    return res.status(400).json({ error: 'Valid email address is required.' });
  }
  if (!phone?.trim() || phone.trim().length < 9) {
    return res.status(400).json({ error: 'Valid phone number is required.' });
  }
  if (!date || !time) {
    return res.status(400).json({ error: 'Date and seating time are required.' });
  }
  const guestCount = Number(guests);
  if (!guestCount || guestCount < 1 || guestCount > 20) {
    return res.status(400).json({ error: 'Guests must be between 1 and 20.' });
  }

  const id = `res-${Date.now()}`;
  const refCode = generateRefCode();
  const createdAt = getTodayISO();

  db.prepare(`
    INSERT INTO reservations (
      id, ref_code, customer_name, email, phone, date, time,
      guests, seating_preference, special_requests, status, created_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?)
  `).run(
    id,
    refCode,
    customerName.trim(),
    email.trim().toLowerCase(),
    phone.trim(),
    date,
    time,
    guestCount,
    seatingPreference || 'Main Dining Hall',
    String(specialRequests || '').trim(),
    createdAt
  );

  const created = db.prepare('SELECT * FROM reservations WHERE id = ?').get(id);
  return res.status(201).json({ reservation: mapReservationRow(created) });
});

// GET /api/reservations/mine (Authenticated user)
router.get('/mine', requireAuth, (req, res) => {
  const rows = db
    .prepare('SELECT * FROM reservations WHERE email = ? ORDER BY created_at DESC, rowid DESC')
    .all(req.user.email.toLowerCase());
  return res.json({ reservations: rows.map(mapReservationRow) });
});

// GET /api/reservations (Admin only)
router.get('/', requireAdmin, (_req, res) => {
  const rows = db
    .prepare('SELECT * FROM reservations ORDER BY created_at DESC, rowid DESC')
    .all();
  return res.json({ reservations: rows.map(mapReservationRow) });
});

// PATCH /api/reservations/:id/status (Admin only)
router.patch('/:id/status', requireAdmin, (req, res) => {
  const { status } = req.body || {};
  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid reservation status.' });
  }
  const existing = db.prepare('SELECT id FROM reservations WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Reservation not found.' });
  }
  db.prepare('UPDATE reservations SET status = ? WHERE id = ?').run(status, req.params.id);
  const updated = db.prepare('SELECT * FROM reservations WHERE id = ?').get(req.params.id);
  return res.json({ reservation: mapReservationRow(updated) });
});

// DELETE /api/reservations/:id (Admin only)
router.delete('/:id', requireAdmin, (req, res) => {
  const result = db.prepare('DELETE FROM reservations WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Reservation not found.' });
  }
  return res.json({ deleted: true, id: req.params.id });
});

export default router;
