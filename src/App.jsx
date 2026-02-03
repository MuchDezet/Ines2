// App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Reve from './components/Reve';
import Ab from './components/Ab';
import ScrollRevealApp from './components/ScrollRevealApp';
import Abu from './components/Abu';
import Ac from './components/Ac';
import Cer from './components/Cer';
import Ti from './components/Ti';
import Footer from './components/Footer';
import Contact from './pages/Contact';
import './index.css';

function AppContent() {
  const location = useLocation();

  return (
    <>
      <Routes location={location}>
        <Route path="/contact" element={
          <>
            <Navbar />
            <Contact />
            <Footer />
          </>
        } />
        <Route path="/" element={
          <>
            <Navbar />
            <div id="hero-section">
              <Hero />
            </div>
            <div id="about-section">
              <Reve />
            </div>
            <div id="about-me-section">
              <Ab />
            </div>
            <div id="scroll-reveal-section">
              <ScrollRevealApp />
            </div>
            <div id="about-us-section">
              <Abu />
            </div>
            <div id="achievements-section">
              <Ac />
            </div>
            <div id="certificates-section">
              <Cer />
            </div>
            <div id="connect-section">
              <Ti />
            </div>
            <Footer />
          </>
        } />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="bg-gray-50 min-h-screen">
        <AppContent />
      </div>
    </Router>
  );
}

export default App;