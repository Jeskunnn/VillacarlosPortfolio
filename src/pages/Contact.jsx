
import React, { useEffect, useRef, useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import "./Contact.css";

export default function Contact() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`contact-section ${visible ? "active" : ""}`}
    >
      {/* ===== MAIN CONTENT ===== */}
      <div className="contact-content">
        <span className="contact-eyebrow">CONNECT WITH ME</span>

        <h1 className="contact-title">Let&apos;s Innovate Together</h1>

        <p className="contact-subtitle">
          I&apos;m always open to discussing new projects, creative ideas, or
          opportunities to be part of your future. Feel free to reach out!
        </p>

        <a
          href="mailto:jeskin.villacarlos@cit.edu"
          className="contact-cta"
        >
          Send Me An Email ↗
        </a>
      </div>

      {/* ===== INFO ROW ===== */}
      <div className="contact-info">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <MdEmail size={28} style={{ marginBottom: 4, color: '#bfc6d1' }} />
          <strong>jeskinv4@gmail.com</strong>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <MdPhone size={28} style={{ marginBottom: 4, color: '#bfc6d1' }} />
          <strong>+63 947 488 2083</strong>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <MdLocationOn size={28} style={{ marginBottom: 4, color: '#bfc6d1' }} />
          <strong>Cebu City, Philippines</strong>
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="contact-footer">
        <div className="footer-inner">
          <div className="footer-left">
            <strong>Jeskin T. Villacarlos</strong>
            <span>Full Stack Developer</span>
          </div>

          <div className="footer-icons">
            <a href="https://github.com/Jeskunnn" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.7.42.36.79 1.09.79 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/jeskin-villacarlos-a146b5392" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm15.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/Jiverish" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24H12.82v-9.294H9.692v-3.622h3.127V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.324-.592 1.324-1.326V1.326C24 .592 23.405 0 22.675 0" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>

        <p className="footer-copy">
          © 2025 Jeskin T. Villacarlos. All rights reserved.
        </p>
      </footer>
    </section>
  );
}
