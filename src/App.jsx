import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ParticleField from "./components/ParticleField.jsx";
import Preloader from "./components/Preloader.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import useLenis from "./hooks/useLenis.js";
import useReveal from "./hooks/useReveal.js";
import About from "./pages/About.jsx";
import Guestbook from "./pages/Guestbook.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  useLenis();
  useReveal();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Preloader visible={loading} />
      <div className={`app-shell${loading ? " is-loading" : ""}`}>
        <ParticleField />
        <Navbar />
        <ScrollToTop />
        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}
