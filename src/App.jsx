import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layout components
import Navbar from './components/Navbar';

// Landing page sections
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import ItineraryPlanner from './components/ItineraryPlanner';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

// Auth pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';

/* ── Landing Page Layout ─────────────────────────────── */
function LandingPage({ darkMode, setDarkMode }) {
  const [destination, setDestination] = useState('');
  const [budget, setBudget] = useState(2500);
  const [duration, setDuration] = useState(5);
  const [interests, setInterests] = useState(['adventure', 'nature']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasPlan, setHasPlan] = useState(false);

  const toggleInterest = (id) =>
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );

  const handleGenerate = () => {
    if (!destination.trim()) return;
    setIsGenerating(true);
    setHasPlan(false);
    setTimeout(() => {
      const el = document.getElementById('planner');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSelectDestination = (destName) => {
    setDestination(destName);
    const el = document.getElementById('home');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero
          destination={destination}
          setDestination={setDestination}
          budget={budget}
          setBudget={setBudget}
          duration={duration}
          setDuration={setDuration}
          interests={interests}
          toggleInterest={toggleInterest}
          onGenerate={handleGenerate}
        />
        <ItineraryPlanner
          destination={destination}
          budget={budget}
          duration={duration}
          interests={interests}
          isGenerating={isGenerating}
          setIsGenerating={setIsGenerating}
          hasPlan={hasPlan}
          setHasPlan={setHasPlan}
        />
        <HowItWorks />
        <Destinations onSelectDestination={handleSelectDestination} />
        <Features />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

/* ── Auth Page Layout (no footer/nav clutter) ─────────── */
function AuthLayout({ darkMode, setDarkMode, children }) {
  return (
    <>
      {children}
    </>
  );
}

/* ── Root App ────────────────────────────────────────── */
export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark class to <html>
  useEffect(() => {
    const root = window.document.documentElement;
    darkMode ? root.classList.add('dark') : root.classList.remove('dark');
  }, [darkMode]);

  return (
    <div className="relative min-h-screen bg-sky-50/40 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Mesh gradient overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none transition-all duration-500 mesh-gradient-light dark:mesh-gradient-dark" />

      <div className="relative z-10">
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Landing */}
              <Route path="/" element={<LandingPage darkMode={darkMode} setDarkMode={setDarkMode} />} />

              {/* Auth Pages */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />

              {/* 404 fallback */}
              <Route path="*" element={
                <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
                  <span className="text-7xl mb-6">🗺️</span>
                  <h1 className="font-display font-extrabold text-4xl text-slate-900 dark:text-white mb-4">Page Not Found</h1>
                  <p className="text-slate-500 dark:text-slate-400 mb-8">Looks like this destination doesn't exist on our map.</p>
                  <a href="/" className="px-6 py-3 rounded-2xl font-bold text-white bg-violet-600 hover:bg-violet-700 transition-all shadow-md shadow-violet-500/20">
                    Back to Explora
                  </a>
                </div>
              } />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </div>
    </div>
  );
}
