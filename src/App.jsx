import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ToastProvider } from './context/ToastContext';
import MainLayout from './components/layout/MainLayout';
import ScrollToTop from './components/layout/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';
import GalleryPage from './pages/GalleryPage';
import ReservationPage from './pages/ReservationPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import Button from './components/common/Button';

function NotFoundPage() {
  return (
    <section
      className="section section-cream"
      style={{ minHeight: '72vh', display: 'flex', alignItems: 'center', textAlign: 'center', paddingTop: '10rem' }}
    >
      <div className="container">
        <span className="eyebrow">Page Not Found</span>
        <h1 style={{ margin: '0.8rem 0 1rem' }}>404</h1>
        <p style={{ maxWidth: 460, margin: '0 auto 2rem' }}>
          The table you requested could not be located. Return to our grand hall to continue exploring.
        </p>
        <Button to="/" variant="gold">
          Return Home
        </Button>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <DataProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                {/* Standalone Protected Admin Console */}
                <Route path="/admin" element={<AdminDashboardPage />} />

                {/* Main Website Shell */}
                <Route element={<MainLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/menu" element={<MenuPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/reservations" element={<ReservationPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </DataProvider>
        </AuthProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
