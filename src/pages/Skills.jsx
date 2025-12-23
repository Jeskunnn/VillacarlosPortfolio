import React, { useState, useEffect, useRef } from 'react';
import {
  SiCplusplus,
  SiCss3,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiLua,
  SiMysql,
  SiTypescript,
  SiAndroidstudio,
  SiFigma,
  SiGithubcopilot,
  SiCanva,
  SiNextdotjs,
  SiPostman,
  SiFirebase,
  SiNodedotjs,
  SiSupabase,
  SiLeetcode,
  SiGeeksforgeeks,
} from 'react-icons/si';
import sNowLogo from '../assets/s-now.png';
import { FaJava } from 'react-icons/fa';

/* ---------------- DATA ---------------- */

const platforms = [
  { icon: <SiFirebase size={48} color="#FFA611" />, label: 'Firebase' },
  { icon: <SiNodedotjs size={48} color="#3C873A" />, label: 'Node.js' },
  { icon: <SiSupabase size={48} color="#3ECF8E" />, label: 'Supabase' },
  { icon: <SiLeetcode size={48} color="#FFA116" />, label: 'LeetCode' },
  { icon: <SiGeeksforgeeks size={48} color="#2F8D46" />, label: 'GeeksforGeeks' },
  { icon: <img src={sNowLogo} alt="ServiceNow" style={{width:48,height:48,objectFit:'contain',borderRadius:12,background:'#fff'}} />, label: 'ServiceNow' },
];

const tabs = [
  { label: 'Languages', key: 'languages' },
  { label: 'Tools', key: 'tools' },
  { label: 'Platforms', key: 'platforms' },
];

const languages = [
  { icon: <SiCplusplus size={48} color="#4F8CC9" />, label: 'C++' },
  { icon: <SiCss3 size={48} color="#2196F3" />, label: 'CSS' },
  { icon: <SiHtml5 size={48} color="#F16529" />, label: 'HTML5' },
  { icon: <SiJavascript size={48} color="#F7DF1E" />, label: 'JavaScript' },
  { icon: <FaJava size={48} color="#E76F00" />, label: 'Java' },
  { icon: <SiKotlin size={48} color="#7F52FF" />, label: 'Kotlin' },
  { icon: <SiLua size={48} color="#2C2D72" />, label: 'Lua' },
  { icon: <SiMysql size={48} color="#00758F" />, label: 'SQL' },
  { icon: <SiTypescript size={48} color="#3178C6" />, label: 'TypeScript' },
];

const tools = [
  { icon: <SiAndroidstudio size={48} color="#3DDC84" />, label: 'Android Studio' },
  { icon: <SiFigma size={48} color="#A259FF" />, label: 'Figma' },
  { icon: <SiGithubcopilot size={48} color="#1DBA54" />, label: 'GitHub Copilot' },
  { icon: <SiCanva size={48} color="#00C4CC" />, label: 'Canva' },
  { icon: <SiMysql size={48} color="#00758F" />, label: 'MySQL' },
  { icon: <SiNextdotjs size={48} color="#fff" />, label: 'Next.js' },
  { icon: <SiPostman size={48} color="#FF6C37" />, label: 'Postman' },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('languages');
  const [animateSideText, setAnimateSideText] = useState(false);
  const sectionRef = useRef(null);

  /* ---------- SCROLL TRIGGER ---------- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setAnimateSideText(entry.isIntersecting);
      },
      { threshold: 0.55 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        width: '100%',
        position: 'relative',
        paddingLeft: '12vw',
        paddingRight: '12vw',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* ---------- SIDE TEXT ---------- */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        {/* LEFT — MY */}
        <div
          style={{
            position: 'absolute',
            left: '4.5vw',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.3em',
            fontSize: '8vw',
            fontWeight: 900,
            color: 'transparent',
            WebkitTextStroke: '2px #e2a94a',
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          {['M', 'Y'].map((char, i) => (
            <span
              key={char}
              style={{
                transform: animateSideText ? 'translateX(0)' : 'translateX(-90px)',
                opacity: animateSideText ? 0.65 : 0,
                transition: 'all 0.8s ease-out',
                transitionDelay: `${i * 0.15}s`,
              }}
            >
              {char}
            </span>
          ))}
        </div>

        {/* RIGHT — SKILLS */}
        <div
          style={{
            position: 'absolute',
            right: '4.5vw',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25em',
            fontSize: '6vw',
            fontWeight: 900,
            color: 'transparent',
            WebkitTextStroke: '2px #e2a94a',
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          {['S', 'K', 'I', 'L', 'L', 'S'].map((char, i) => (
            <span
              key={`${char}-${i}`}
              style={{
                transform: animateSideText ? 'translateX(0)' : 'translateX(90px)',
                opacity: animateSideText ? 0.65 : 0,
                transition: 'all 0.8s ease-out',
                transitionDelay: `${i * 0.12}s`,
              }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- CENTER CONTENT ---------- */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            maxWidth: 540,
            width: '100%',
            background: 'rgba(24,26,27,0.92)',
            borderRadius: '1.2rem',
            boxShadow: '0 4px 24px #0006',
            padding: '1.6rem 1.4rem',
          }}
        >
          {/* TABS */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginBottom: '2rem' }}>
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  background: activeTab === tab.key ? '#ee1111ff' : 'transparent',
                  color: activeTab === tab.key ? '#fff' : '#bfc6d1',
                  border: 'none',
                  borderRadius: '1.5rem',
                  fontWeight: 700,
                  padding: '0.6rem 2.3rem',
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* CONTENT */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.1rem' }}>
            {(activeTab === 'languages'
              ? languages
              : activeTab === 'tools'
              ? tools
              : platforms
            ).map(item => (
              <div
                key={item.label}
                className="skills-card"
                style={{
                  background: 'rgba(20,22,24,0.7)',
                  borderRadius: '0.9rem',
                  padding: '1.1rem 0',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  border: '1px solid #23272e',
                }}
              >
                {item.icon}
                <div style={{ marginTop: '0.6rem', color: '#bfc6d1', fontWeight: 600 }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
