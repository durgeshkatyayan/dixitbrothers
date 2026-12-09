import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { WelcomeContactPopup } from './components/ContactUI.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { BrandDetailPage, SolarBrandsPage } from './pages/SolarBrandsPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';

export default function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);

  return (
    <div className="min-h-screen min-w-[320px] bg-white font-sans text-navy antialiased">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/solar-brands" element={<SolarBrandsPage />} />
        <Route path="/solar-brands/:slug" element={<BrandDetailPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {/* {welcomeOpen && <WelcomeContactPopup onClose={() => setWelcomeOpen(false)} />} */}
    </div>
  );
}
