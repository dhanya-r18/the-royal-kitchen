import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  Check,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Trash2,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import MenuManager from '../components/admin/MenuManager';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { formatDate, formatTime12h, getTodayISO } from '../utils/formatters';
import './AdminDashboardPage.css';

function statusBadge(status) {
  if (status === 'Confirmed') return 'success';
  if (status === 'Pending') return 'warning';
  if (status === 'Cancelled') return 'danger';
  return 'info';
}

export default function AdminDashboardPage() {
  const { currentUser, isAdmin, loading, users, logout } = useAuth();
  const {
    menuItems,
    reservations,
    inquiries,
    updateReservationStatus,
    deleteReservation,
    updateInquiryStatus,
    deleteInquiry,
  } = useData();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [tab, setTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [resFilter, setResFilter] = useState('All');

  // Wait for JWT session check before redirecting
  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--color-cream)',
          fontFamily: 'var(--font-serif)',
          fontSize: '1.5rem',
          color: 'var(--color-espresso)',
        }}
      >
        Loading Royal Kitchen Console…
      </div>
    );
  }

  // Protect Admin Route
  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const todayISO = getTodayISO();
  const pendingCount = reservations.filter((r) => r.status === 'Pending').length;
  const unreadInquiries = inquiries.filter((i) => i.status === 'Unread').length;
  const activeDishes = menuItems.filter((d) => d.available).length;
  const todayGuests = reservations
    .filter((r) => r.date === todayISO && r.status !== 'Cancelled')
    .reduce((sum, r) => sum + Number(r.guests || 0), 0);

  const filteredReservations = reservations.filter(
    (r) => resFilter === 'All' || r.status === resFilter
  );

  const cuisineCounts = ['South Indian', 'North Indian', 'Chinese'].map((c) => ({
    name: c,
    count: menuItems.filter((m) => m.cuisine === c).length,
    pct: menuItems.length
      ? Math.round((menuItems.filter((m) => m.cuisine === c).length / menuItems.length) * 100)
      : 0,
  }));

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'reservations', label: 'Reservations', icon: CalendarCheck, badge: pendingCount || null },
    { id: 'menu', label: 'Menu Manager', icon: UtensilsCrossed },
    { id: 'inquiries', label: 'Inquiries', icon: MessageSquare, badge: unreadInquiries || null },
    { id: 'guests', label: 'Registered Guests', icon: Users },
  ];

  const handleStatus = async (id, status, name) => {
    try {
      await updateReservationStatus(id, status);
      addToast({
        type: status === 'Cancelled' ? 'info' : 'success',
        title: `Booking ${status}`,
        message: `${name}'s table reservation is now marked ${status}.`,
      });
    } catch (err) {
      addToast({ type: 'error', title: 'Update Failed', message: err.message });
    }
  };

  return (
    <div className="admin-shell">
      {sidebarOpen && (
        <div className="admin-sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__brand">
          <Link to="/" className="brand">
            <span className="brand__monogram">R</span>
            <span className="brand__text">
              <span className="brand__title">Royal Kitchen</span>
              <span className="brand__subtitle">Admin Console</span>
            </span>
          </Link>
        </div>

        <nav className="admin-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav__btn ${tab === item.id ? 'admin-nav__btn--active' : ''}`}
                onClick={() => {
                  setTab(item.id);
                  setSidebarOpen(false);
                }}
              >
                <span>
                  <Icon size={17} />
                  {item.label}
                </span>
                {item.badge ? <span className="admin-nav__count">{item.badge}</span> : null}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar__footer">
          <Button
            to="/"
            variant="outline-light"
            size="sm"
            fullWidth
            iconRight={<ExternalLink size={14} />}
          >
            View Live Site
          </Button>
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            icon={<LogOut size={14} />}
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="admin-signout-btn"
          >
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button
              type="button"
              className="admin-menu-toggle"
              aria-label="Open admin menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div>
              <h1>
                {tab === 'overview' && 'Executive Overview'}
                {tab === 'reservations' && 'Table Reservations'}
                {tab === 'menu' && 'Culinary Menu Manager'}
                {tab === 'inquiries' && 'Concierge Inquiries'}
                {tab === 'guests' && 'Registered Guests'}
              </h1>
              <p>Welcome back, {currentUser?.name || 'Administrator'}</p>
            </div>
          </div>

          <Button to="/reservations" variant="dark" size="sm">
            + New Booking
          </Button>
        </header>

        <main className="admin-content">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <>
              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-card__top">
                    <span className="kpi-card__label">Total Reservations</span>
                    <span className="kpi-card__icon">
                      <CalendarCheck size={17} />
                    </span>
                  </div>
                  <div className="kpi-card__value">{reservations.length}</div>
                  <div className="kpi-card__note">{pendingCount} awaiting confirmation</div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-card__top">
                    <span className="kpi-card__label">Today’s Covers</span>
                    <span className="kpi-card__icon">
                      <Users size={17} />
                    </span>
                  </div>
                  <div className="kpi-card__value">{todayGuests}</div>
                  <div className="kpi-card__note">Active seated guests today</div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-card__top">
                    <span className="kpi-card__label">Active Menu Dishes</span>
                    <span className="kpi-card__icon">
                      <UtensilsCrossed size={17} />
                    </span>
                  </div>
                  <div className="kpi-card__value">{activeDishes}</div>
                  <div className="kpi-card__note">of {menuItems.length} total cataloged</div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-card__top">
                    <span className="kpi-card__label">Unread Inquiries</span>
                    <span className="kpi-card__icon">
                      <Mail size={17} />
                    </span>
                  </div>
                  <div className="kpi-card__value">{unreadInquiries}</div>
                  <div className="kpi-card__note">from Contact Us form</div>
                </div>
              </div>

              <div className="admin-overview-grid">
                <div className="admin-panel">
                  <div className="admin-panel__header">
                    <h2>Upcoming Reservations</h2>
                    <Button variant="outline" size="sm" onClick={() => setTab('reservations')}>
                      Manage All
                    </Button>
                  </div>
                  <div className="table-scroll">
                    <table className="admin-table" style={{ minWidth: 520 }}>
                      <thead>
                        <tr>
                          <th>Ref</th>
                          <th>Guest</th>
                          <th>Date & Time</th>
                          <th>Guests</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {reservations.slice(0, 5).map((r) => (
                          <tr key={r.id}>
                            <td className="admin-table__ref">{r.refCode}</td>
                            <td style={{ fontWeight: 600 }}>{r.customerName}</td>
                            <td>
                              {formatDate(r.date)} • {formatTime12h(r.time)}
                            </td>
                            <td>{r.guests}</td>
                            <td>
                              <Badge variant={statusBadge(r.status)}>{r.status}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel__header">
                    <h2>Cuisine Mix</h2>
                  </div>
                  <div className="dist-list">
                    {cuisineCounts.map((c) => (
                      <div key={c.name}>
                        <div className="dist-row__top">
                          <span style={{ fontWeight: 600 }}>{c.name}</span>
                          <span style={{ color: '#7a6353' }}>
                            {c.count} dishes ({c.pct}%)
                          </span>
                        </div>
                        <div className="dist-bar">
                          <div className="dist-bar__fill" style={{ width: `${c.pct}%` }} />
                        </div>
                      </div>
                    ))}
                    <div
                      style={{
                        marginTop: '0.5rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid rgba(184,146,74,0.2)',
                        fontSize: '0.84rem',
                        color: '#5c4638',
                      }}
                    >
                      Every dish edited inside Menu Manager updates the live website immediately.
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* RESERVATIONS */}
          {tab === 'reservations' && (
            <div className="admin-panel">
              <div className="admin-panel__header">
                <h2>All Reservations ({filteredReservations.length})</h2>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={`filter-pill ${
                        resFilter === status ? 'filter-pill--active' : ''
                      }`}
                      onClick={() => setResFilter(status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="table-scroll">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Ref</th>
                      <th>Guest Details</th>
                      <th>Date & Time</th>
                      <th>Guests</th>
                      <th>Area</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReservations.map((r) => (
                      <tr key={r.id}>
                        <td className="admin-table__ref">{r.refCode}</td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{r.customerName}</div>
                          <div style={{ fontSize: '0.76rem', color: '#7a6353' }}>
                            {r.email} • {r.phone}
                          </div>
                        </td>
                        <td>
                          <div>{formatDate(r.date)}</div>
                          <div style={{ fontSize: '0.78rem', color: '#9a7634', fontWeight: 600 }}>
                            {formatTime12h(r.time)}
                          </div>
                        </td>
                        <td>{r.guests}</td>
                        <td>{r.seatingPreference}</td>
                        <td>
                          <Badge variant={statusBadge(r.status)}>{r.status}</Badge>
                        </td>
                        <td>
                          <div className="admin-actions-row">
                            {r.status !== 'Confirmed' && r.status !== 'Completed' && (
                              <button
                                type="button"
                                className="icon-btn icon-btn--success"
                                title="Confirm"
                                onClick={() => handleStatus(r.id, 'Confirmed', r.customerName)}
                              >
                                <Check size={15} />
                              </button>
                            )}
                            {r.status === 'Confirmed' && (
                              <button
                                type="button"
                                className="icon-btn"
                                title="Mark Completed"
                                onClick={() => handleStatus(r.id, 'Completed', r.customerName)}
                              >
                                <CalendarCheck size={15} />
                              </button>
                            )}
                            {r.status !== 'Cancelled' && (
                              <button
                                type="button"
                                className="icon-btn icon-btn--danger"
                                title="Cancel"
                                onClick={() => handleStatus(r.id, 'Cancelled', r.customerName)}
                              >
                                <X size={15} />
                              </button>
                            )}
                            <button
                              type="button"
                              className="icon-btn icon-btn--danger"
                              title="Delete record"
                              onClick={async () => {
                                try {
                                  await deleteReservation(r.id);
                                  addToast({
                                    type: 'info',
                                    title: 'Booking Deleted',
                                    message: `${r.refCode} has been removed.`,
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
            </div>
          )}

          {/* MENU MANAGER */}
          {tab === 'menu' && <MenuManager />}

          {/* INQUIRIES */}
          {tab === 'inquiries' && (
            <div className="admin-panel">
              <div className="admin-panel__header">
                <h2>Guest Correspondence ({inquiries.length})</h2>
              </div>
              <div className="inquiry-list">
                {inquiries.map((inq) => (
                  <div className="inquiry-card" key={inq.id}>
                    <div className="inquiry-card__top">
                      <div>
                        <h3 style={{ fontSize: '1.4rem' }}>{inq.subject}</h3>
                        <div className="inquiry-card__meta">
                          {inq.name} • {inq.email}
                          {inq.phone ? ` • ${inq.phone}` : ''} • {formatDate(inq.date)}
                        </div>
                      </div>
                      <Badge variant={inq.status === 'Unread' ? 'warning' : 'success'}>
                        {inq.status}
                      </Badge>
                    </div>
                    <p className="inquiry-card__message">{inq.message}</p>
                    <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                      {inq.status === 'Unread' && (
                        <Button
                          variant="gold"
                          size="sm"
                          icon={<Check size={14} />}
                          onClick={async () => {
                            try {
                              await updateInquiryStatus(inq.id, 'Replied');
                              addToast({
                                type: 'success',
                                title: 'Marked Replied',
                                message: `Inquiry from ${inq.name} marked resolved.`,
                              });
                            } catch (err) {
                              addToast({ type: 'error', title: 'Update Failed', message: err.message });
                            }
                          }}
                        >
                          Mark as Replied
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<Trash2 size={14} />}
                        onClick={async () => {
                          try {
                            await deleteInquiry(inq.id);
                            addToast({ type: 'info', title: 'Inquiry Deleted', message: 'Removed from inbox.' });
                          } catch (err) {
                            addToast({ type: 'error', title: 'Delete Failed', message: err.message });
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GUESTS */}
          {tab === 'guests' && (
            <div className="admin-panel">
              <div className="admin-panel__header">
                <h2>Registered Accounts ({users.length})</h2>
              </div>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Joined</th>
                      <th>Reservations</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => {
                      const count = reservations.filter(
                        (r) => r.email.toLowerCase() === u.email.toLowerCase()
                      ).length;
                      return (
                        <tr key={u.id}>
                          <td style={{ fontWeight: 600 }}>{u.name}</td>
                          <td>{u.email}</td>
                          <td>{u.phone || '—'}</td>
                          <td>
                            <Badge variant={u.role === 'admin' ? 'dark' : 'gold'}>
                              {u.role}
                            </Badge>
                          </td>
                          <td>{formatDate(u.joinedAt)}</td>
                          <td>{count}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
