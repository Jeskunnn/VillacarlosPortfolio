import React, { useEffect, useRef, useState } from 'react';
import './Projects.css';

import chroniclesImg from '../assets/chronicles.jpg';
import leanImg from '../assets/lean.png';
import lean2Img from '../assets/lean2.png';

import chipinImg from '../assets/chipin.png';
import chipin2Img from '../assets/chipin2.png';

import orderupImg from '../assets/orderup.png';
import orderup2Img from '../assets/orderup2.png';

import eteeapImg from '../assets/eteeap.png';
import eteeap2Img from '../assets/eteeap2.png';
import eteeap3Img from '../assets/eteeap3.png';
import eteeap4Img from '../assets/eteeap4.png';
import eteeap5Img from '../assets/eteeap5.png';
import eteeap6Img from '../assets/eteeap6.png';

const projects = [
  {
    id: 'chronicles',
    year: '2023',
    title: 'The Mockingjay : Chronicles of Lean',
    subtitle: 'Java OOP2 Game',
    images: [chroniclesImg, leanImg, lean2Img],
    description:
      'The Mockingjay : Chronicles of Lean, is an open world RPG 2d game, with custom pixel art, world generating system and strategic battle style, if you love final fantasy you are gonna love this game! Made using Java, with complete login and security GUI for account security and variety.',
    tags: ['Java', 'OOP', 'Pixel Art'],
    source: 'https://github.com/tumulakivan/lean-chronicles',
  },
  {
    id: 'chipin',
    year: '2024',
    title: 'ChipIn',
    subtitle: 'Collaborative Expense Tracking',
    images: [chipinImg, chipin2Img],
    description:
      'ChipIn is a a Collaborative expense tracking platform with expense input system, participant management, and automated cost-splitting calculations with OAuth authentication using Google for login this project was created for a fast and equal system on travel payments and other collaborative events. using Java Springboot, React and Android Studio, as well as Supabase.',
    tags: ['Spring Boot', 'React', 'Supabase'],
    source: 'https://github.com/Jeskunnn/ChipIn',
  },
  {
    id: 'orderup',
    year: '2022–2023',
    title: 'OrderUp',
    subtitle: 'Inventory Management System',
    images: [orderupImg, orderup2Img],
    description:
      'Orderup is an inventory management system for Riceboy, a restaurant found in La Guardia, Lahug Cebu City, with the features for event creation and notification, as well as Online menu display and prices. Created using firebase and Javascript this project was one of my favorite ones to work on.',
    tags: ['Firebase', 'JavaScript'],
    source: 'https://github.com/Jeskunnn/OrderUp',
  },
  {
    id: 'eteeap',
    year: '2024–2025',
    title: 'ETEEAPP',
    subtitle: 'Streamlined Application Management Platform',
    images: [
      eteeapImg,
      eteeap2Img,
      eteeap3Img,
      eteeap4Img,
      eteeap5Img,
      eteeap6Img,
    ],
    description:
      'The purpose of the EteeAPP system is to streamline and automate the Expanded Tertiary Education Equivalency and Accreditation Program (ETEEAP) application process for Cebu Institute of Technology University.',
    tags: ['Java SpringBoot', 'React', 'Neon', 'Netlify', 'Render'],
    source: 'https://github.com/Jeskunnn/Capstone1',
  },
];

function ImageCarousel({ images }) {
  const [current, setCurrent] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setOpacity(0);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % images.length);
        setOpacity(1);
      }, 700);
    }, 7000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="project-image-wrapper">
      <img
        src={images[current]}
        alt=""
        className="project-image"
        style={{ opacity }}
      />
    </div>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const sectionRef = useRef(null);
  const [animateSideText, setAnimateSideText] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setAnimateSideText(entry.isIntersecting),
      { threshold: 0.35 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const total = projects.length;

  const getIndex = (offset) =>
    (activeIndex + offset + total) % total;

  const visible = [getIndex(-1), getIndex(0), getIndex(1)];

  const next = () => {
    if (isAnimating) return;
    setDirection('right');
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex((i) => (i + 1) % total);
      setDirection(null);
      setIsAnimating(false);
    }, 450);
  };

  const prev = () => {
    if (isAnimating) return;
    setDirection('left');
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex((i) => (i - 1 + total) % total);
      setDirection(null);
      setIsAnimating(false);
    }, 450);
  };

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        width: '100%',
        position: 'relative',
        paddingRight: '9vw', // ✅ reduced
        overflow: 'hidden',
      }}
    >
      {/* SIDE TEXT — PROJECTS */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: '5.5vw',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.02em',
            fontSize: '3.5vw',
            fontWeight: 900,
            color: 'transparent',
            WebkitTextStroke: '1.5px #e2a94a',
            opacity: animateSideText ? 0.6 : 0,
            userSelect: 'none',
          }}
        >
          {['P','R','O','J','E','C','T','S'].map((char, i) => (
            <span
              key={char}
              style={{
                transform: animateSideText
                  ? 'translateX(0)'
                  : 'translateX(60px)',
                transition: 'all 0.7s ease-in-out',
                transitionDelay: `${i * 0.12}s`,
              }}
            >
              {char}
            </span>
          ))}
        </div>
        {/* SIDE TEXT — PERSONAL (LEFT) */}
<div
  style={{
    position: 'absolute',
    left: '5.5vw',
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.02em',
    fontSize: '3.5vw',
    fontWeight: 900,
    color: 'transparent',
    WebkitTextStroke: '1.5px #e2a94a',
    opacity: animateSideText ? 0.6 : 0,
    userSelect: 'none',
  }}
>
  {['P','E','R','S','O','N','A','L'].map((char, i) => (
    <span
      key={char}
      style={{
        transform: animateSideText
          ? 'translateX(0)'
          : 'translateX(-60px)', // ⬅ slide IN from left
        transition: 'all 0.7s ease-in-out',
        transitionDelay: `${i * 0.12}s`,
      }}
    >
      {char}
    </span>
  ))}
</div>
        
      </div>

      {/* PROJECTS CONTENT (UNCHANGED) */}
      <div className="projects-root">
        <div className="click-zone left" onClick={prev} />
        <div className="click-zone right" onClick={next} />

        <div
          className={`projects-track ${
            direction === 'right'
              ? 'slide-right'
              : direction === 'left'
              ? 'slide-left'
              : ''
          }`}
        >
          {visible.map((index, position) => {
            const project = projects[index];
            const isCenter = position === 1;

            return (
              <div
                key={project.id}
                className={`project-card ${
                  isCenter ? 'active' : 'inactive'
                }`}
              >
                <ImageCarousel images={project.images} />
                <span className="project-year">{project.year}</span>
                <h2 className="project-title">{project.title}</h2>
                <a className="project-subtitle">{project.subtitle}</a>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <a
                    href={project.source}
                    className="btn dark"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Source 🔗
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
