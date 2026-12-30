import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { db, getTodayISO } from '../db.js';
import { requireAdmin, requireAuth, sanitizeUser, signToken } from '../middleware/auth.js';

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { name, email, phone = '', password } = req.body || {};

  if (!name?.trim() || name.trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
  }
  if (!email?.trim() || !EMAIL_RE.test(email.trim())) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!password || String(password).length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  const normalized = email.trim().toLowerCase();
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(normalized);
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: name.trim(),
    email: normalized,
    phone: String(phone || '').trim(),
    password_hash: bcrypt.hashSync(String(password), 10),
    role: 'customer',
    joined_at: getTodayISO(),
  };

  db.prepare(`
    INSERT INTO users (id, name, email, phone, password_hash, role, joined_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    newUser.id,
    newUser.name,
    newUser.email,
    newUser.phone,
    newUser.password_hash,
    newUser.role,
    newUser.joined_at
  );

  const safeUser = sanitizeUser(newUser);
  const token = signToken(safeUser);
  return res.status(201).json({ user: safeUser, token });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email?.trim() || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const normalized = email.trim().toLowerCase();
  const row = db.prepare('SELECT * FROM users WHERE email = ?').get(normalized);
  if (!row || !bcrypt.compareSync(String(password), row.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const safeUser = sanitizeUser(row);
  const token = signToken(safeUser);
  return res.json({ user: safeUser, token });
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.sub);
  if (!row) {
    return res.status(404).json({ error: 'Account not found.' });
  }
  return res.json({ user: sanitizeUser(row) });
});

// GET /api/auth/users (Admin only)
router.get('/users', requireAdmin, (_req, res) => {
  const rows = db.prepare('SELECT * FROM users ORDER BY joined_at DESC').all();
  return res.json({ users: rows.map(sanitizeUser) });
});

export default router;
