import React from 'react';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: '#111' }}>
      <header style={{ display: 'flex', alignItems: 'center', padding: '2rem 4rem' }}>
        <div style={{ fontWeight: 700, fontSize: 28, color: '#FF4D5A' }}>
          Jeskin's Portfolio
        </div>
        <nav style={{ marginLeft: 'auto', display: 'flex', gap: '2rem' }}>
          <a href="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</a>
          <a href="/about" style={{ color: '#fff', textDecoration: 'none' }}>About</a>
          <a href="/skills" style={{ color: '#fff', textDecoration: 'none' }}>Skills</a>
          <a href="/projects" style={{ color: '#fff', textDecoration: 'none' }}>Projects</a>
          <a href="/achievements" style={{ color: '#fff', textDecoration: 'none' }}>Achievements</a>
          <a href="/certifications" style={{ color: '#fff', textDecoration: 'none' }}>Certifications</a>
          <a href="/contact" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a>
        </nav>
      </header>
      <main style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
        <div style={{ maxWidth: 600 }}>
          <div style={{ color: '#FF4D5A', letterSpacing: 2, fontSize: 18, marginBottom: 8, textShadow: '2px 2px 8px #a0001a' }}>
            HELLO THERE, I AM
          </div>
          <h1 style={{ fontSize: 56, color: '#fff', margin: 0 }}>
            Jeskin T. Villacarlos
          </h1>
          <h2 style={{ color: '#FF4D5A', fontWeight: 400, margin: '8px 0 16px 0', textShadow: '2px 2px 12px #a0001a' }}>
            Full Stack / Software Developer / Database Manager
          </h2>
          <p style={{ color: '#ccc', fontSize: 18 }}>
            Experienced software developer with 2+ years in building interactive and robust web, game, and mobile applications. Dedicated to delivering visually appealing and functional products.
          </p>
          <div style={{ marginTop: 32, display: 'flex', gap: 16 }}>
            <button style={{ background: '#FF4D5A', color: '#111', border: 'none', borderRadius: 8, padding: '12px 32px', fontWeight: 600, fontSize: 18, cursor: 'pointer', boxShadow: '0 4px 16px #00e6ff44' }}>
              View My Work
            </button>
            <button style={{ background: '#222', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 32px', fontWeight: 600, fontSize: 18, cursor: 'pointer' }}>
              Get In Touch
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
