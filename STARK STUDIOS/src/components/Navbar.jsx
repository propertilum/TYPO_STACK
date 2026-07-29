import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  // We grab the magic function 'changeTheme' and the current active 'theme' string from our brain engine
  const { theme, changeTheme } = useTheme();

  // This is a simple list of our themes to help us build the buttons cleanly
  const themesList = [
    { id: 'cyberpunk', name: 'ACID', color: '#ADFF2F' },
    { id: 'retro-pulp', name: 'PULP', color: '#FFD966' },
    { id: 'tokyo-dark', name: 'TOKYO', color: '#00FF66' },
    { id: 'monochrome', name: 'MONO', color: '#EAEAEA' }
  ];

  // Smooth scroll helper
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav style={styles.navBar}>
      {/* Left side branding logo box */}
      <div style={styles.logoBox}>
        <span style={styles.logoText}>TYPO__STACK</span>
      </div>

      {/* Center navigation links */}
      <div style={styles.navLinks}>
        <a href="#services" className="brutal-link" onClick={(e) => scrollToSection(e, 'services')} style={styles.navLink}>
          [SERVICES]
        </a>
        <a href="#showcase-grid" className="brutal-link" onClick={(e) => scrollToSection(e, 'showcase-grid')} style={styles.navLink}>
          [WORK]
        </a>
        <a href="#sticker-sandbox" className="brutal-link" onClick={(e) => scrollToSection(e, 'sticker-sandbox')} style={styles.navLink}>
          [SANDBOX]
        </a>
        <a href="#core-metrics" className="brutal-link" onClick={(e) => scrollToSection(e, 'core-metrics')} style={styles.navLink}>
          [METRICS]
        </a>
        <a href="#experience-timeline" className="brutal-link" onClick={(e) => scrollToSection(e, 'experience-timeline')} style={styles.navLink}>
          [TIMELINE]
        </a>
        <a href="#connect-matrix" className="brutal-link" onClick={(e) => scrollToSection(e, 'connect-matrix')} style={styles.navLink}>
          [CONNECT]
        </a>
      </div>

      {/* Right side menu: Theme Switcher */}
      <div style={styles.menuRight}>
        <span style={styles.matrixLabel}>THEME:</span>
        <div style={styles.matrixGrid}>
          {themesList.map((item) => (
            <button
              key={item.id}
              onClick={() => changeTheme(item.id)}
              className="brutal-btn"
              style={{
                ...styles.themeBtn,
                backgroundColor: item.color,
                borderWidth: theme === item.id ? '4px' : '2px',
                padding: '4px 12px',
                fontSize: '0.75rem'
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// --- Pure Layout CSS Styles mapped inside JavaScript objects ---
const styles = {
  navBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    width: '100%',
    minHeight: '64px',
    height: 'auto',
    flexWrap: 'wrap',
    gap: '16px',
    backgroundColor: 'var(--theme-card-bg)',
    borderBottom: 'var(--border-thick)',
    boxSizing: 'border-box',
    padding: '12px 24px',
  },
  logoBox: {
    border: 'var(--border-thin)',
    backgroundColor: 'var(--theme-text)',
    padding: '6px 12px',
    transform: 'rotate(-1deg)', /* Intentional brutalist tilt */
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontWeight: '900',
    color: 'var(--theme-bg)',
    letterSpacing: '0.05em',
  },
  navLinks: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  navLink: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    color: 'var(--theme-text)',
    textDecoration: 'none',
    padding: '4px 8px',
    display: 'inline-block',
  },
  menuRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  matrixLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
    color: 'var(--theme-text)',
  },
  matrixGrid: {
    display: 'flex',
    gap: '8px',
  },
  themeBtn: {
    margin: 0,
    cursor: 'pointer',
    fontFamily: 'var(--font-mono)',
  }
};

export default Navbar;