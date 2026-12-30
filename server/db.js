import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import { INITIAL_MENU } from '../src/data/menuData.js';
import { SEED_INQUIRIES, SEED_RESERVATIONS, SEED_USERS } from '../src/data/seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, 'royalkitchen.db');

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

export const db = new DatabaseSync(DB_PATH);

// Enable WAL & foreign keys for reliability
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

export function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      phone TEXT DEFAULT '',
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('customer', 'admin')) DEFAULT 'customer',
      joined_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      cuisine TEXT NOT NULL,
      course TEXT NOT NULL,
      price REAL NOT NULL,
      is_veg INTEGER NOT NULL DEFAULT 1,
      spice_level INTEGER NOT NULL DEFAULT 1,
      is_popular INTEGER NOT NULL DEFAULT 0,
      is_special INTEGER NOT NULL DEFAULT 0,
      available INTEGER NOT NULL DEFAULT 1,
      image TEXT NOT NULL,
      short_desc TEXT DEFAULT '',
      ingredients_json TEXT DEFAULT '[]',
      pairing TEXT DEFAULT '',
      allergens TEXT DEFAULT 'None',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS reservations (
      id TEXT PRIMARY KEY,
      ref_code TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL,
      email TEXT NOT NULL COLLATE NOCASE,
      phone TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      guests INTEGER NOT NULL,
      seating_preference TEXT DEFAULT 'Main Dining Hall',
      special_requests TEXT DEFAULT '',
      status TEXT NOT NULL CHECK(status IN ('Pending', 'Confirmed', 'Completed', 'Cancelled')) DEFAULT 'Pending',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL COLLATE NOCASE,
      phone TEXT DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      date TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('Unread', 'Replied')) DEFAULT 'Unread'
    );
  `);

  seedIfEmpty();
}

function seedIfEmpty() {
  const userCount = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;
  if (userCount === 0) {
    const insertUser = db.prepare(`
      INSERT INTO users (id, name, email, phone, password_hash, role, joined_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    for (const u of SEED_USERS) {
      const hash = bcrypt.hashSync(u.password, 10);
      insertUser.run(u.id, u.name, u.email.toLowerCase(), u.phone || '', hash, u.role, u.joinedAt);
    }
  }

  const menuCount = db.prepare('SELECT COUNT(*) AS count FROM menu_items').get().count;
  if (menuCount === 0) {
    const insertDish = db.prepare(`
      INSERT INTO menu_items (
        id, name, cuisine, course, price, is_veg, spice_level,
        is_popular, is_special, available, image, short_desc,
        ingredients_json, pairing, allergens
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const item of INITIAL_MENU) {
      insertDish.run(
        item.id,
        item.name,
        item.cuisine,
        item.course,
        item.price,
        item.isVeg ? 1 : 0,
        item.spiceLevel ?? 1,
        item.isPopular ? 1 : 0,
        item.isSpecial ? 1 : 0,
        item.available !== false ? 1 : 0,
        item.image,
        item.shortDesc || '',
        JSON.stringify(item.ingredients || []),
        item.pairing || '',
        item.allergens || 'None'
      );
    }
  }

  const resCount = db.prepare('SELECT COUNT(*) AS count FROM reservations').get().count;
  if (resCount === 0) {
    const insertRes = db.prepare(`
      INSERT INTO reservations (
        id, ref_code, customer_name, email, phone, date, time,
        guests, seating_preference, special_requests, status, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const r of SEED_RESERVATIONS) {
      insertRes.run(
        r.id,
        r.refCode,
        r.customerName,
        r.email.toLowerCase(),
        r.phone,
        r.date,
        r.time,
        r.guests,
        r.seatingPreference || 'Main Dining Hall',
        r.specialRequests || '',
        r.status || 'Pending',
        r.createdAt
      );
    }
  }

  const inqCount = db.prepare('SELECT COUNT(*) AS count FROM inquiries').get().count;
  if (inqCount === 0) {
    const insertInq = db.prepare(`
      INSERT INTO inquiries (id, name, email, phone, subject, message, date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const inq of SEED_INQUIRIES) {
      insertInq.run(
        inq.id,
        inq.name,
        inq.email.toLowerCase(),
        inq.phone || '',
        inq.subject,
        inq.message,
        inq.date,
        inq.status || 'Unread'
      );
    }
  }
}

export function mapMenuRow(row) {
  let ingredients = [];
  try {
    ingredients = JSON.parse(row.ingredients_json || '[]');
  } catch {
    ingredients = [];
  }
  return {
    id: row.id,
    name: row.name,
    cuisine: row.cuisine,
    course: row.course,
    price: Number(row.price),
    isVeg: Boolean(row.is_veg),
    spiceLevel: Number(row.spice_level),
    isPopular: Boolean(row.is_popular),
    isSpecial: Boolean(row.is_special),
    available: Boolean(row.available),
    image: row.image,
    shortDesc: row.short_desc || '',
    ingredients,
    pairing: row.pairing || '',
    allergens: row.allergens || 'None',
  };
}

export function mapReservationRow(row) {
  return {
    id: row.id,
    refCode: row.ref_code,
    customerName: row.customer_name,
    email: row.email,
    phone: row.phone,
    date: row.date,
    time: row.time,
    guests: Number(row.guests),
    seatingPreference: row.seating_preference || 'Main Dining Hall',
    specialRequests: row.special_requests || '',
    status: row.status,
    createdAt: row.created_at,
  };
}

export function mapInquiryRow(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone || '',
    subject: row.subject,
    message: row.message,
    date: row.date,
    status: row.status,
  };
}

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateRefCode() {
  const check = db.prepare('SELECT id FROM reservations WHERE ref_code = ?');
  for (let i = 0; i < 15; i += 1) {
    const code = `TRK-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!check.get(code)) return code;
  }
  return `TRK-${Date.now().toString().slice(-5)}`;
}
