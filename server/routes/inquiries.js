import { Router } from 'express';
import { db, getTodayISO, mapInquiryRow } from '../db.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// POST /api/inquiries (Public)
router.post('/', (req, res) => {
  const { name, email, phone = '', subject, message } = req.body || {};
  if (!name?.trim() || name.trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your name.' });
  }
  if (!email?.trim() || !EMAIL_RE.test(email.trim())) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!subject?.trim() || !message?.trim() || message.trim().length < 10) {
    return res.status(400).json({ error: 'Subject and a brief message are required.' });
  }

  const id = `inq-${Date.now()}`;
  const date = getTodayISO();

  db.prepare(`
    INSERT INTO inquiries (id, name, email, phone, subject, message, date, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'Unread')
  `).run(
    id,
    name.trim(),
    email.trim().toLowerCase(),
    String(phone || '').trim(),
    subject.trim(),
    message.trim(),
    date
  );

  const created = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
  return res.status(201).json({ inquiry: mapInquiryRow(created) });
});

// GET /api/inquiries (Admin only)
router.get('/', requireAdmin, (_req, res) => {
  const rows = db.prepare('SELECT * FROM inquiries ORDER BY date DESC, rowid DESC').all();
  return res.json({ inquiries: rows.map(mapInquiryRow) });
});

// PATCH /api/inquiries/:id/status (Admin only)
router.patch('/:id/status', requireAdmin, (req, res) => {
  const { status } = req.body || {};
  if (!['Unread', 'Replied'].includes(status)) {
    return res.status(400).json({ error: 'Invalid inquiry status.' });
  }
  const existing = db.prepare('SELECT id FROM inquiries WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }
  db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, req.params.id);
  const updated = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(req.params.id);
  return res.json({ inquiry: mapInquiryRow(updated) });
});

// DELETE /api/inquiries/:id (Admin only)
router.delete('/:id', requireAdmin, (req, res) => {
  const result = db.prepare('DELETE FROM inquiries WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }
  return res.json({ deleted: true, id: req.params.id });
});

export default router;
