import React from 'react';
import jeskinImg from '../assets/jeskin.jpg';

export default function About() {
  return (
    <div className="about-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', color: '#fff', padding: '0 2rem', position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', maxWidth: '1100px', width: '100%' }}>
        {/* Profile Image */}
        <div style={{ flex: '0 0 auto', marginRight: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={jeskinImg}
            alt="Profile"
            style={{
              width: '320px',
              height: '320px',
              objectFit: 'cover',
              borderRadius: '50%',
              border: '4px solid #870b13ff',
              boxShadow: '0 0 32px #f2090944',
              background: '#222',
            }}
          />
        </div>
        {/* Text Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: '#af3e46ff', letterSpacing: '2px', fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 500,  }}>
            HELLO THERE, I AM
          </div>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, margin: 0, lineHeight: 1.1 }}>
            Jeskin T. Villacarlos
          </h1>
          <h2 style={{ color: '#af3e46ff', fontWeight: 600, margin: '0.5rem 0 1.5rem 0', fontSize: '2rem' }}>
            Full Stack Developer/Database Administrator
          </h2>
          <p style={{ color: '#ccc', fontSize: '1.05rem', marginBottom: '2rem', maxWidth: '600px', textAlign: 'justify' }}>
            Experienced full stack developer with 3+ years in the pot. I create interactive, user-friendly and engaging web and mobile systems. Constantly learning new things and improving is my raison d'être. I would be happy to contribute and be of service for your future prospects.
          </p>
        </div>
      </div>
    </div>
  );
}
