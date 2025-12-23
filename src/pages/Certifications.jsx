import React from 'react';
import badge1 from '../assets/badge1.png';
import badge2 from '../assets/badge2.png';
import cert1  from '../assets/c-cert.png';
import cert2 from '../assets/certification-mysql.png';
import jsCert from '../assets/javascript.png';

export default function Certifications() {
 
  const certifications = [
    {
      image: cert2,
      title: 'CodeChum SQL Certification',
      org: 'CODECHUM',
      year: 'Issued 2023',
      proof: cert2,
    },
    {
      image: badge2,
      title: 'AWS Academy Graduate: Cloud Foundations',
      org: 'AMAZON WEB SERVICES',
      year: 'Issued 2025',
      proof: badge2,
    },
    {
      image: badge1,
      title: 'AWS Academy Graduate: Cloud Architecting',
      org: 'AMAZON WEB SERVICES',
      year: 'Issued 2025',
      proof: badge1,
    },
    {
      image: cert1,
      title: 'Introduction to C++',
      org: 'Sololearn',
      year: 'Issued 2025',
      proof: cert1,
    },
    {
      image: jsCert,
      title: 'JavaScript Certification',
      org: 'JavaScript Institute',
      year: 'Issued 2023',
      proof: jsCert,
    },
    {
      comingSoon: true
    },
  ];


  return (
    <section style={{ background: 'transparent', color: '#fff', padding: '0.5rem 0 1rem 0' }}>
      <div style={{ textAlign: 'center', paddingTop: '0.5rem', paddingBottom: '0.2rem' }}>
        <div style={{ color: '#af3e46ff', letterSpacing: '0.2em', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.15rem' }}>
          CERTIFICATIONS
        </div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
          My Certifications and Event Participations
        </h1>
        <div style={{ color: '#bfc9d1', fontSize: '0.85rem', margin: '0.2rem 0 0.7rem 0' }}>
          Highlights from my recent certifications, commitment completion and event participations.
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 1rem',
        }}
      >
        {certifications.map((cert, idx) => (
          cert.comingSoon ? (
            <div
              key={idx}
              className="cert-card coming-soon"
              style={{
                background: 'rgba(30,32,36,0.10)',
                border: '1.5px dashed #00e6ff55',
                borderRadius: '1.1rem',
                boxShadow: 'none',
                padding: '0.7rem 0.6rem 0.6rem 0.6rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minHeight: '150px',
                justifyContent: 'center',
                color: '#af3e46ff',
                fontWeight: 700,
                fontSize: '1.1rem',
                letterSpacing: '0.05em',
                cursor: 'default',
                transition: 'box-shadow 0.22s cubic-bezier(.4,2,.6,1), transform 0.22s cubic-bezier(.4,2,.6,1)',
              }}
            >
              Coming Soon
            </div>
          ) : (
            <div
              key={idx}
              className="cert-card"
              style={{
                background: 'rgba(30,32,36,0.22)',
                borderRadius: '1.1rem',
                boxShadow: '0 2px 12px #00e6ff22, 0 1px 4px #0002',
                padding: '0.7rem 0.6rem 0.6rem 0.6rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minHeight: '150px',
                position: 'relative',
                cursor: 'pointer',
                transition: 'box-shadow 0.22s cubic-bezier(.4,2,.6,1), transform 0.22s cubic-bezier(.4,2,.6,1)',
              }}
            >
              <img
                src={cert.image}
                alt={cert.title}
                style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '0.5rem', marginBottom: '0.5rem', background: '#fff' }}
              />
              <div style={{ fontWeight: 700, fontSize: '0.92rem', textAlign: 'center', marginBottom: '0.22rem', color: '#fff' }}>{cert.title}</div>
              <div style={{ color: '#af3e46ff', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.08em', marginBottom: '0.08rem' }}>{cert.org}</div>
              <div style={{ color: '#bfc9d1', fontSize: '0.75rem', marginBottom: '0.4rem' }}>{cert.year}</div>
              <a
                href={cert.proof}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: 'auto',
                  background: 'none',
                  borderRadius: '0.7rem',
                  padding: '0.18rem 0.5rem',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  transition: 'background 0.18s, color 0.18s',
                }}
                className="cert-proof-btn"
              >
                VIEW PROOF
                <svg width="16" height="16" fill="none" stroke="#a9999aff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 13V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
          )
        ))}
      </div>
    </section>

  );
}
