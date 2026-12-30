import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_MENU } from '../data/menuData';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { currentUser, isAdmin } = useAuth();
  const [menuItems, setMenuItems] = useState(INITIAL_MENU);
  const [reservations, setReservations] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [apiConnected, setApiConnected] = useState(true);

  const refreshMenu = useCallback(async () => {
    try {
      const data = await api.getMenu();
      setMenuItems(data.items || []);
      setApiConnected(true);
    } catch {
      setApiConnected(false);
    }
  }, []);

  const refreshReservations = useCallback(async () => {
    if (!currentUser) {
      setReservations([]);
      return;
    }
    try {
      const data = isAdmin
        ? await api.getAllReservations()
        : await api.getMyReservations();
      setReservations(data.reservations || []);
    } catch {
      setReservations([]);
    }
  }, [currentUser, isAdmin]);

  const refreshInquiries = useCallback(async () => {
    if (!isAdmin) {
      setInquiries([]);
      return;
    }
    try {
      const data = await api.getAllInquiries();
      setInquiries(data.inquiries || []);
    } catch {
      setInquiries([]);
    }
  }, [isAdmin]);

  // Initial menu load from SQLite API
  useEffect(() => {
    refreshMenu();
  }, [refreshMenu]);

  // Load reservations / inquiries when auth state changes
  useEffect(() => {
    refreshReservations();
    refreshInquiries();
  }, [refreshReservations, refreshInquiries]);

  // Reservations CRUD
  const createReservation = useCallback(async (payload) => {
    const data = await api.createReservation(payload);
    const created = data.reservation;
    if (created) {
      setReservations((prev) => [created, ...prev]);
    }
    return created;
  }, []);

  const updateReservationStatus = useCallback(async (id, status) => {
    const data = await api.updateReservationStatus(id, status);
    setReservations((prev) => prev.map((r) => (r.id === id ? data.reservation : r)));
    return data.reservation;
  }, []);

  const deleteReservation = useCallback(async (id) => {
    await api.deleteReservation(id);
    setReservations((prev) => prev.filter((r) => r.id !== id));
  }, []);

  // Menu CRUD (Admin)
  const addMenuItem = useCallback(async (item) => {
    const data = await api.addMenuItem(item);
    setMenuItems((prev) => [data.item, ...prev]);
    return data.item;
  }, []);

  const updateMenuItem = useCallback(async (id, updates) => {
    const data = await api.updateMenuItem(id, updates);
    setMenuItems((prev) => prev.map((item) => (item.id === id ? data.item : item)));
    return data.item;
  }, []);

  const toggleDishAvailability = useCallback(async (id) => {
    const data = await api.toggleDishAvailability(id);
    setMenuItems((prev) => prev.map((item) => (item.id === id ? data.item : item)));
    return data.item;
  }, []);

  const deleteMenuItem = useCallback(async (id) => {
    await api.deleteMenuItem(id);
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Inquiries CRUD
  const createInquiry = useCallback(async (payload) => {
    const data = await api.createInquiry(payload);
    if (isAdmin && data.inquiry) {
      setInquiries((prev) => [data.inquiry, ...prev]);
    }
    return data.inquiry;
  }, [isAdmin]);

  const updateInquiryStatus = useCallback(async (id, status) => {
    const data = await api.updateInquiryStatus(id, status);
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? data.inquiry : inq)));
    return data.inquiry;
  }, []);

  const deleteInquiry = useCallback(async (id) => {
    await api.deleteInquiry(id);
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  }, []);

  const value = {
    menuItems,
    reservations,
    inquiries,
    apiConnected,
    refreshMenu,
    refreshReservations,
    refreshInquiries,
    createReservation,
    updateReservationStatus,
    deleteReservation,
    addMenuItem,
    updateMenuItem,
    toggleDishAvailability,
    deleteMenuItem,
    createInquiry,
    updateInquiryStatus,
    deleteInquiry,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
