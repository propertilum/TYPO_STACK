import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [glitchText, setGlitchText] = useState('BOLD');
  const phrases = ['BOLD', 'CREATIVE', 'UNIQUE', 'FAST'];
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // --- LIVE SYSTEM CLOCK ---
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- TEXT GLITCH MATRIX ENGINE ---
  useEffect(() => {
    let phraseIndex = 0;
    let intervalId;

    const scrambleText = () => {
      const targetPhrase = phrases[phraseIndex];
      let iterations = 0;
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&*_+=';

      clearInterval(intervalId);
      
      intervalId = setInterval(() => {
        setGlitchText(() => 
          targetPhrase
            .split('')
            .map((char, index) => {
              if (index < iterations) return targetPhrase[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iterations >= targetPhrase.length) {
          clearInterval(intervalId);
          setTimeout(() => {
            phraseIndex = (phraseIndex + 1) % phrases.length;
            scrambleText();
          }, 3000); // Transitions phrase every 3 seconds
        }
        iterations += 1 / 2;
      }, 30);
    };

    scrambleText();
    return () => clearInterval(intervalId);
  }, []);

  // --- SMOOTH SCROLL ANCHOR LOGIC ---
  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section style={styles.heroSection}>
      {/* HEADER UTILITY BAR */}
      <div style={styles.topUtilityBar}>
        <div style={styles.sysLabel}>STATUS: AVAILABLE FOR WORK</div>
        <div style={styles.sysClock}>
          TIME: {time}
        </div>
      </div>

      {/* LEFT COLUMN: The Massive Typographic Manifesto */}
      <div style={styles.leftCol}>
        <div style={styles.badge}>FRONTEND DEVELOPER & GRAPHIC DESIGNER</div>
        <h1 style={styles.displayHeadline}>
          WE BUILD <br />
          <span style={styles.highlightText}>{glitchText}</span> <br />
          WEB SYSTEMS.
        </h1>
        <p style={styles.subParagraph}>
          I build fast, interactive web applications and design clean visual systems. While I specialize in bold, signature typography, I can build any kind of layout or style you want.
        </p>
        
        {/* ACTION CONTROLS */}
        <div style={styles.btnFrame}>
          <button 
            onClick={() => scrollToSection('showcase-grid')} 
            className="brutal-btn" 
            style={styles.primaryBtn}
          >
            VIEW WORK ↓
          </button>
          <button 
            onClick={() => scrollToSection('sticker-sandbox')} 
            className="brutal-btn" 
            style={styles.secondaryBtn}
          >
            TRY SANDBOX ↗
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN: The Chunky Avatar Badge Frame */}
      <div style={styles.rightCol}>
        <div style={styles.avatarFrame}>
          <div style={styles.graphicGlyph}>✦</div>
          <div style={styles.avatarLabel}>TYPO__STACK // PORTFOLIO</div>
        </div>
      </div>
    </section>
  );
};

// --- Rigid Neo-Brutalist Inline Layout Arrays ---
const styles = {
  topUtilityBar: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: 'var(--border-thick)',
    paddingBottom: '16px',
    marginBottom: '24px',
    gap: '12px',
    flexWrap: 'wrap'
  },
  sysLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: 'var(--theme-text)'
  },
  sysClock: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: 'var(--theme-text)',
    border: 'var(--border-thin)',
    backgroundColor: 'var(--theme-card-bg)',
    padding: '6px 12px',
    boxShadow: 'var(--shadow-distance-secondary) var(--shadow-distance-secondary) 0px var(--theme-text)'
  },
  heroSection: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '48px',
    padding: '32px 0 64px 0',
    alignItems: 'center',
    width: '100%',
    boxSizing: 'border-box',
  },
  leftCol: {
    flex: '2 1 600px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '24px',
  },
  badge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    backgroundColor: 'var(--theme-secondary)',
    color: '#000000',
    border: 'var(--border-thin)',
    padding: '4px 12px',
    transform: 'rotate(1deg)',
  },
  displayHeadline: {
    fontSize: 'var(--text-d1)',
    lineHeight: '0.95',
    letterSpacing: '-0.03em',
    color: 'var(--theme-text)',
    margin: 0,
  },
  highlightText: {
    backgroundColor: 'var(--theme-primary)',
    color: '#000000',
    padding: '0 12px',
    display: 'inline-block',
    minWidth: '220px', /* Keeps layout text boxes stable during scramble calculations */
  },
  subParagraph: {
    fontFamily: 'var(--font-body)',
    fontSize: '1.25rem',
    lineHeight: '1.5',
    color: 'var(--theme-text)',
    maxWidth: '540px',
    margin: 0,
  },
  btnFrame: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    backgroundColor: 'var(--theme-accent)',
    color: '#000000',
    padding: '14px 24px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    cursor: 'pointer'
  },
  secondaryBtn: {
    backgroundColor: 'var(--theme-card-bg)',
    color: 'var(--theme-text)',
    padding: '14px 24px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    cursor: 'pointer'
  },
  rightCol: {
    flex: '1 1 300px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarFrame: {
    width: '300px',
    height: '300px',
    backgroundColor: 'var(--theme-card-bg)',
    border: 'var(--border-thick)',
    boxShadow: 'var(--shadow-primary)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    transform: 'rotate(-2deg)',
  },
  graphicGlyph: {
    fontSize: '6rem',
    fontWeight: '900',
    color: 'var(--theme-primary)',
    userSelect: 'none',
  },
  avatarLabel: {
    position: 'absolute',
    bottom: '16px',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    borderTop: 'var(--border-thin)',
    width: '100%',
    textAlign: 'center',
    paddingTop: '8px',
    color: 'var(--theme-text)',
  }
};

export default Hero;