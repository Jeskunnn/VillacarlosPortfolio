import React, { useEffect, useRef, useState } from 'react';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact';
import './style.css';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [showHeader, setShowHeader] = useState(true);

  const hideTimerRef = useRef(null);
  const currentIndexRef = useRef(0);
  const wheelDeltaRef = useRef(0);
  const animationRef = useRef(null);

  /* ---------------- FINISHER HEADER ---------------- */
  useEffect(() => {
    if (window.FinisherHeader) {
      new window.FinisherHeader({
        count: 10,
        size: { min: 1300, max: 1500, pulse: 0 },
        speed: {
          x: { min: 0.1, max: 0.6 },
          y: { min: 0.1, max: 0.6 },
        },
        colors: {
          background: '#161418',
          particles: ['#ff4848', '#000000', '#3748e4', '#000000', '#c12d2d'],
        },
        blending: 'overlay',
        opacity: { center: 0.5, edge: 0.05 },
        skew: -2,
        shapes: ['c'],
      });
    }
  }, []);

  /* ---------------- HEADER AUTO-HIDE ---------------- */
  useEffect(() => {
    const resetTimer = () => {
      setShowHeader(true);
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        setShowHeader(false);
      }, 3500);
    };

    const handleMouseMove = (e) => {
      if (e.clientY < 40) resetTimer();
    };

    resetTimer();
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearTimeout(hideTimerRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  /* ---------------- SCROLLSPY ---------------- */
  useEffect(() => {
    const mainContent = document.querySelector('.main-content');
    if (!mainContent) return;

    const handleScroll = () => {
      let closest = 0;
      let minDistance = Infinity;
      const viewportCenter = mainContent.offsetHeight / 2;

      sections.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const mainRect = mainContent.getBoundingClientRect();
        const center = rect.top - mainRect.top + rect.height / 2;
        const distance = Math.abs(center - viewportCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closest = idx;
        }
      });

      currentIndexRef.current = closest;
      setActiveSection(sections[closest].id);
    };

    mainContent.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => mainContent.removeEventListener('scroll', handleScroll);
  }, []);

  /* ---------------- EASING ---------------- */
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  /* ---------------- CORE SCROLL ---------------- */
  const scrollToIndex = (index) => {
    const mainContent = document.querySelector('.main-content');
    const target = document.getElementById(sections[index].id);
    if (!mainContent || !target) return;

    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    const start = mainContent.scrollTop;
    const end = target.offsetTop;
    const change = end - start;
    const duration = 550;
    const startTime = performance.now();

    const prevSnap = mainContent.style.scrollSnapType;
    mainContent.style.scrollSnapType = 'none';

    const animate = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      mainContent.scrollTop = start + change * ease(t);

      if (t < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        mainContent.scrollTop = end;
        mainContent.style.scrollSnapType = prevSnap || 'y mandatory';
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  const scrollToSection = (id) => {
    const index = sections.findIndex((s) => s.id === id);
    if (index !== -1) scrollToIndex(index);
  };

  /* ---------------- WHEEL ---------------- */
  useEffect(() => {
    const mainContent = document.querySelector('.main-content');
    if (!mainContent) return;

    const onWheel = (e) => {
      e.preventDefault();
      wheelDeltaRef.current += e.deltaY;

      if (Math.abs(wheelDeltaRef.current) >= 60) {
        const dir = wheelDeltaRef.current > 0 ? 1 : -1;
        wheelDeltaRef.current = 0;
        const next = currentIndexRef.current + dir;
        if (next >= 0 && next < sections.length) {
          scrollToIndex(next);
        }
      }
    };

    mainContent.addEventListener('wheel', onWheel, { passive: false });
    return () => mainContent.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <>
      {/* ---------------- HEADER ---------------- */}
      <header
        onMouseEnter={() => setShowHeader(true)}
        style={{
          position: 'fixed',
          top: showHeader ? 20 : -80,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 300,
          opacity: showHeader ? 1 : 0,
          pointerEvents: showHeader ? 'auto' : 'none',
          transition: 'all 0.6s cubic-bezier(.22,1,.36,1)',
          backdropFilter: 'blur(14px)',
          background: 'rgba(20,20,25,0.65)',
          padding: '0.8rem 2rem',
          borderRadius: '999px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          display: 'flex',
          gap: '1.8rem',
        }}
      >
        {sections.map((sec) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color:
                activeSection === sec.id ? '#FF4D5A' : '#ccc',
            }}
          >
            {sec.label}
          </button>
        ))}
      </header>

      {/* ---------------- BACKGROUND ---------------- */}
      <div
        className="finisher-header"
        style={{
          width: '100vw',
          height: '120vh',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* ---------------- MAIN ---------------- */}
      <main
        className="main-content"
        tabIndex={0}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <section id="about" className="section"><About /></section>
        <section id="skills" className="section"><Skills /></section>
        <section id="projects" className="section"><Projects /></section>
        <section id="certifications" className="section"><Certifications /></section>
        <section id="contact" className="section"><Contact /></section>

        {/* DOT NAV */}
        <nav
          className="dot-nav"
          style={{
            position: 'fixed',
            right: 24,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 3,
          }}
        >
          {sections.map((sec) => (
            <button
              key={sec.id}
              className={activeSection === sec.id ? 'dot active' : 'dot'}
              onClick={() => scrollToSection(sec.id)}
              aria-label={sec.label}
            />
          ))}
        </nav>
      </main>
    </>
  );
}

export default App;
