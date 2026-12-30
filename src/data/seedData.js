/* ==========================================================================
   The Royal Kitchen — Seed Data for Reservations, Inquiries & Accounts
   ========================================================================== */

import { addDaysISO, getTodayISO } from '../utils/formatters.js';

export const SEED_RESERVATIONS = [
  {
    id: 'res-101',
    refCode: 'TRK-4821',
    customerName: 'Kavitha Narayanan',
    email: 'kavitha.n@example.com',
    phone: '+91 98401 23456',
    date: getTodayISO(),
    time: '19:30',
    guests: 4,
    seatingPreference: 'Window Table',
    specialRequests: 'Celebrating parents’ 30th anniversary; quiet corner if possible.',
    status: 'Confirmed',
    createdAt: addDaysISO(-2),
  },
  {
    id: 'res-102',
    refCode: 'TRK-4834',
    customerName: 'Arjun Malhotra',
    email: 'guest@royalkitchen.com',
    phone: '+91 98200 77812',
    date: addDaysISO(1),
    time: '20:00',
    guests: 2,
    seatingPreference: 'Candlelit Booth',
    specialRequests: 'One vegetarian guest, mild spice preferred.',
    status: 'Confirmed',
    createdAt: addDaysISO(-1),
  },
  {
    id: 'res-103',
    refCode: 'TRK-4850',
    customerName: 'Meera & Siddharth Rao',
    email: 'meera.rao@example.com',
    phone: '+91 98450 66210',
    date: addDaysISO(2),
    time: '13:00',
    guests: 6,
    seatingPreference: 'Heritage Courtyard',
    specialRequests: 'Two high chairs needed for young children.',
    status: 'Pending',
    createdAt: getTodayISO(),
  },
  {
    id: 'res-104',
    refCode: 'TRK-4862',
    customerName: 'Daniel Park',
    email: 'daniel.park@example.com',
    phone: '+91 99001 44519',
    date: addDaysISO(3),
    time: '20:30',
    guests: 8,
    seatingPreference: 'Private Dining Suite',
    specialRequests: 'Corporate tasting dinner — South & North Indian highlights.',
    status: 'Pending',
    createdAt: getTodayISO(),
  },
  {
    id: 'res-105',
    refCode: 'TRK-4799',
    customerName: 'Deepika Krishnan',
    email: 'deepika.k@example.com',
    phone: '+91 98409 11284',
    date: addDaysISO(-2),
    time: '19:00',
    guests: 3,
    seatingPreference: 'Main Dining Hall',
    specialRequests: 'No peanuts please.',
    status: 'Completed',
    createdAt: addDaysISO(-5),
  },
  {
    id: 'res-106',
    refCode: 'TRK-4788',
    customerName: 'Rohan Chatterjee',
    email: 'rohan.c@example.com',
    phone: '+91 97400 88213',
    date: addDaysISO(-1),
    time: '21:00',
    guests: 2,
    seatingPreference: 'Window Table',
    specialRequests: 'Plans changed — rescheduled for next month.',
    status: 'Cancelled',
    createdAt: addDaysISO(-4),
  },
];

export const SEED_INQUIRIES = [
  {
    id: 'inq-1',
    name: 'Nandini Iyer',
    email: 'nandini.iyer@example.com',
    phone: '+91 98402 55410',
    subject: 'Private Dining & Banquet Inquiry',
    message:
      'We are planning an intimate engagement dinner for 24 guests next month and would love to review your customized royal tasting menus.',
    date: getTodayISO(),
    status: 'Unread',
  },
  {
    id: 'inq-2',
    name: 'Thomas Matthew',
    email: 'thomas.m@example.com',
    phone: '+91 98840 99321',
    subject: 'Gluten-Free Dining Options',
    message:
      'Do your South Indian main courses and Tandoori platters accommodate strict gluten-free guests? Thank you for your time.',
    date: addDaysISO(-1),
    status: 'Replied',
  },
  {
    id: 'inq-3',
    name: 'Shreya Kapoor',
    email: 'shreya.k@example.com',
    phone: '+91 98111 24680',
    subject: 'Gift Voucher Request',
    message:
      'I would like to purchase a digital dining gift voucher worth ₹5,000 for my parents’ anniversary dinner.',
    date: addDaysISO(-3),
    status: 'Unread',
  },
];

export const SEED_USERS = [
  {
    id: 'user-admin',
    name: 'Vikramaditya Sen',
    email: 'admin@royalkitchen.com',
    phone: '+91 44 2815 9000',
    password: 'password123',
    role: 'admin',
    joinedAt: '2024-01-15',
  },
  {
    id: 'user-guest-1',
    name: 'Arjun Malhotra',
    email: 'guest@royalkitchen.com',
    phone: '+91 98200 77812',
    password: 'password123',
    role: 'customer',
    joinedAt: '2025-06-10',
  },
  {
    id: 'user-guest-2',
    name: 'Kavitha Narayanan',
    email: 'kavitha.n@example.com',
    phone: '+91 98401 23456',
    password: 'password123',
    role: 'customer',
    joinedAt: '2025-08-22',
  },
  {
    id: 'user-guest-3',
    name: 'Meera Rao',
    email: 'meera.rao@example.com',
    phone: '+91 98450 66210',
    password: 'password123',
    role: 'customer',
    joinedAt: '2026-02-04',
  },
];

export const RESTAURANT_INFO = {
  name: 'The Royal Kitchen',
  tagline: 'Heritage Fine Dining Since 1998',
  addressLine1: '14 Heritage Palace Road, Nungambakkam',
  addressLine2: 'Chennai, Tamil Nadu 600034',
  phone: '+91 44 2815 9000',
  conciergePhone: '+91 98400 19980',
  email: 'reservations@theroyalkitchen.com',
  hours: [
    { label: 'Lunch Service', value: '12:00 PM – 3:30 PM' },
    { label: 'Royal High Tea', value: '4:00 PM – 6:00 PM' },
    { label: 'Dinner Service', value: '7:00 PM – 11:00 PM' },
    { label: 'Sunday Grand Feast', value: '12:00 PM – 11:30 PM' },
  ],
};

export const TIME_SLOTS = {
  lunch: ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30'],
  dinner: ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
};

export const SEATING_OPTIONS = [
  'Main Dining Hall',
  'Window Table',
  'Candlelit Booth',
  'Heritage Courtyard',
  'Private Dining Suite',
];
