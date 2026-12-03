import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyMobileBar from './components/StickyMobileBar';
import EnquiryModal from './components/EnquiryModal';
import LegalModals from './components/LegalModals';

import HomePage from './pages/HomePage';
import LoansPage from './pages/LoansPage';
import CalculatorPage from './pages/CalculatorPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

import { translations } from './data/translations';
import { updatePageSeo, updateFaqSchema } from './utils/seo';

const LANG_STORAGE_KEY = 'jfb_lang';

function getInitialLang(search) {
  const params = new URLSearchParams(search);
  const queryLang = params.get('lang');
  if (queryLang === 'ta' || queryLang === 'en') {
    return queryLang;
  }
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ta' || saved === 'en') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export default function App() {
  const location = useLocation();
  const [currentLang, setCurrentLang] = useState(() => getInitialLang(location.search));
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryInitialData, setEnquiryInitialData] = useState({});
  const [activeLegalModal, setActiveLegalModal] = useState(null);

  const t = translations[currentLang] || translations.en;

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch {
      // ignore storage errors
    }
  }, [currentLang]);

  useEffect(() => {
    updatePageSeo({ pathname: location.pathname, lang: currentLang });
    if (!location.pathname.startsWith('/loans')) {
      updateFaqSchema(null);
    }
  }, [location.pathname, currentLang]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const handleOpenEnquiry = (initial = {}) => {
    setEnquiryInitialData(initial);
    setEnquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Sticky Header with Logo, Navigation, Call & Language Switcher */}
      <Navbar
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        t={t}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                t={t}
                currentLang={currentLang}
                onOpenEnquiry={handleOpenEnquiry}
              />
            }
          />
          <Route
            path="/loans"
            element={
              <LoansPage
                t={t}
                currentLang={currentLang}
                onOpenEnquiry={handleOpenEnquiry}
              />
            }
          />
          <Route
            path="/loans/:loanSlug"
            element={
              <LoansPage
                t={t}
                currentLang={currentLang}
                onOpenEnquiry={handleOpenEnquiry}
              />
            }
          />
          <Route
            path="/emi-calculator"
            element={
              <CalculatorPage
                t={t}
                currentLang={currentLang}
                onOpenEnquiry={handleOpenEnquiry}
              />
            }
          />
          <Route
            path="/about"
            element={
              <AboutPage
                t={t}
                currentLang={currentLang}
                onOpenEnquiry={handleOpenEnquiry}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <ContactPage
                t={t}
                currentLang={currentLang}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Slide 14 Trust Footer & Regulatory Disclaimer */}
      <Footer
        currentLang={currentLang}
        t={t}
        onOpenPrivacy={() => setActiveLegalModal('privacy')}
        onOpenTerms={() => setActiveLegalModal('terms')}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Slide 4: Sticky Mobile Call & WhatsApp Bar */}
      <StickyMobileBar
        t={t}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Slide 11: Callback & Guidance Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        t={t}
        currentLang={currentLang}
        initialData={enquiryInitialData}
      />

      {/* Slide 14: Privacy Policy & Terms Modals */}
      <LegalModals
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
        currentLang={currentLang}
      />
    </div>
  );
}
