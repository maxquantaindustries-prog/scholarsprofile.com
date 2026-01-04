
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ApproachPage from './pages/ApproachPage';
import ConsultationPage from './pages/ConsultationPage';
import PlansPage from './pages/PlansPage';

const App: React.FC = () => {
  const location = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-academic-ivory text-academic-navy">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
