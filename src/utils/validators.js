/* ==========================================================================
   The Royal Kitchen — Form Validation Helpers
   ========================================================================== */

import { getTodayISO } from './formatters';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s-]{8,15}$/;

export function validateReservation(values) {
  const errors = {};

  if (!values.customerName?.trim() || values.customerName.trim().length < 2) {
    errors.customerName = 'Please enter the guest full name (at least 2 characters).';
  }

  if (!values.email?.trim() || !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address for confirmation.';
  }

  if (!values.phone?.trim() || !PHONE_RE.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid contact number (at least 9 digits).';
  }

  if (!values.date) {
    errors.date = 'Please choose a dining date.';
  } else if (values.date < getTodayISO()) {
    errors.date = 'Reservation date cannot be in the past.';
  }

  if (!values.time) {
    errors.time = 'Please select a preferred seating time.';
  }

  const guests = Number(values.guests);
  if (!guests || guests < 1 || guests > 20) {
    errors.guests = 'Party size must be between 1 and 20 guests.';
  }

  return errors;
}

export function validateContact(values) {
  const errors = {};

  if (!values.name?.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email?.trim() || !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone?.trim() && !PHONE_RE.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.subject?.trim()) {
    errors.subject = 'Please enter or select a subject.';
  }

  if (!values.message?.trim() || values.message.trim().length < 12) {
    errors.message = 'Please share a brief message (at least 12 characters).';
  }

  return errors;
}

export function validateLogin(values) {
  const errors = {};
  if (!values.email?.trim() || !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.password || values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

export function validateSignup(values) {
  const errors = validateLogin(values);
  if (!values.name?.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (values.phone?.trim() && !PHONE_RE.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}
