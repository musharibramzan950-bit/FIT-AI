import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import WizardPage from './pages/WizardPage';
import DashboardPage from './pages/DashboardPage';
import BMIPage from './pages/BMIPage';
import ContactPage from './pages/ContactPage';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user, login, logout } = useAuth();
  const [page, setPage] = useState('home');
  const [authMode, setAuthMode] = useState('login');
  const [userData, setUserData] = useState(null);

  const nav = (p) => setPage(p);

  const handleAuth = (u) => {
    login(u);
    nav('wizard');
  };

  const handleLogout = () => {
    logout();
    setUserData(null);
    nav('home');
  };

  const handleWizardComplete = (data) => {
    setUserData(data);
    nav('dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar
        page={page}
        onNav={(p) => {
          if ((p === 'dashboard' || p === 'wizard') && !user) {
            setAuthMode('login');
            nav('auth');
          } else {
            nav(p);
          }
        }}
        user={user}
        onLogout={handleLogout}
      />

      <div style={{ paddingTop: 64 }}>
        {page === 'home' && (
          <LandingPage
            user={user}
            onStart={() => {
              if (user) nav('wizard');
              else { setAuthMode('signup'); nav('auth'); }
            }}
            onDash={() => nav(userData ? 'dashboard' : 'wizard')}
          />
        )}

        {page === 'auth' && (
          <AuthPage
            mode={authMode}
            onAuth={handleAuth}
            onSwitch={() => setAuthMode(m => m === 'login' ? 'signup' : 'login')}
          />
        )}

        {page === 'login' && (
          <AuthPage
            mode="login"
            onAuth={handleAuth}
            onSwitch={() => { setAuthMode('signup'); nav('auth'); }}
          />
        )}

        {page === 'signup' && (
          <AuthPage
            mode="signup"
            onAuth={handleAuth}
            onSwitch={() => { setAuthMode('login'); nav('auth'); }}
          />
        )}

        {page === 'wizard' && (
          <WizardPage
            user={user}
            onComplete={handleWizardComplete}
          />
        )}

        {page === 'dashboard' && (
          <DashboardPage
            userData={userData}
            onNewAnalysis={() => nav('wizard')}
          />
        )}

        {page === 'bmi' && <BMIPage />}
        {page === 'contact' && <ContactPage />}
      </div>
    </div>
  );
}
