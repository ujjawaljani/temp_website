import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import PaymentAggregator from './pages/PaymentAggregator.jsx';
import Netc from './pages/Netc.jsx';
import Escalation from './pages/Escalation.jsx';

// Scroll to top on route change, or to the #anchor when one is present.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/pa-contact-us" element={<Contact />} />
          <Route path="/pa-pg" element={<PaymentAggregator />} />
          <Route path="/netc-switch" element={<Netc />} />
          <Route path="/escalation-matrix" element={<Escalation />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
