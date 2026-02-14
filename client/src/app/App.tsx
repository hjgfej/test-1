import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RegisterPage } from './pages/RegisterPage';
import { AdminPage } from './pages/AdminPage';

function AppShell() {
  const [showRegistration, setShowRegistration] = useState(false);
  const reopenTimerRef = useRef<number | null>(null);
  const location = useLocation();
  const suppressPopupRoutes = new Set(['/register', '/admin']);
  const shouldShowPopup = !suppressPopupRoutes.has(location.pathname);

  useEffect(() => {
    if (!shouldShowPopup) {
      setShowRegistration(false);
      if (reopenTimerRef.current) {
        clearTimeout(reopenTimerRef.current);
        reopenTimerRef.current = null;
      }
      return;
    }

    const alreadyRegistered = sessionStorage.getItem('registration_completed') === 'true';
    if (alreadyRegistered) {
      return;
    }

    const timer = setTimeout(() => {
      setShowRegistration(true);
    }, 5000);

    return () => {
      clearTimeout(timer);
      if (reopenTimerRef.current) {
        clearTimeout(reopenTimerRef.current);
      }
    };
  }, [shouldShowPopup]);

  const handleRegistrationComplete = () => {
    sessionStorage.setItem('registration_completed', 'true');
    setShowRegistration(false);
    if (reopenTimerRef.current) {
      clearTimeout(reopenTimerRef.current);
      reopenTimerRef.current = null;
    }
  };

  const handleRegistrationCancel = () => {
    const alreadyRegistered = sessionStorage.getItem('registration_completed') === 'true';
    if (alreadyRegistered) {
      return;
    }

    setShowRegistration(false);

    if (reopenTimerRef.current) {
      clearTimeout(reopenTimerRef.current);
    }

    reopenTimerRef.current = window.setTimeout(() => {
      const isDone = sessionStorage.getItem('registration_completed') === 'true';
      if (!isDone) {
        setShowRegistration(true);
      }
    }, 10000);
  };

  const handleOpenRegistration = () => {
    const alreadyRegistered = sessionStorage.getItem('registration_completed') === 'true';
    if (!alreadyRegistered) {
      setShowRegistration(true);
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header onRegisterClick={handleOpenRegistration} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:categoryId" element={<CategoryDetailPage />} />
            <Route path="/products/:categoryId/:productId" element={<ProductDetailPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
        <Footer onRegisterClick={handleOpenRegistration} />
      </div>
      <RegistrationModal
        isOpen={showRegistration}
        onComplete={handleRegistrationComplete}
        onCancel={handleRegistrationCancel}
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
