import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { theme, changeTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const themesList = [
    { id: 'cyberpunk', name: 'ACID', color: '#ADFF2F', textColor: '#000000' },
    { id: 'retro-pulp', name: 'PULP', color: '#FFD966', textColor: '#000000' },
    { id: 'tokyo-dark', name: 'TOKYO', color: '#00FF66', textColor: '#000000' },
    { id: 'monochrome', name: 'MONO', color: '#EAEAEA', textColor: '#000000' }
  ];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMenuOpen(false); // Close mobile menu when a link is clicked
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

      {/* Center navigation links (Desktop) */}
      <div className="nav-desktop-links" style={styles.navLinks}>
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
          [STATS]
        </a>
        <a href="#experience-timeline" className="brutal-link" onClick={(e) => scrollToSection(e, 'experience-timeline')} style={styles.navLink}>
          [HISTORY]
        </a>
        <a href="#connect-matrix" className="brutal-link" onClick={(e) => scrollToSection(e, 'connect-matrix')} style={styles.navLink}>
          [CONNECT]
        </a>
      </div>

      {/* Right side menu: Theme Switcher (Desktop) */}
      <div className="nav-desktop-theme" style={styles.menuRight}>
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
                color: item.textColor,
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

      {/* Mobile Hamburger Button */}
      <button 
        onClick={() => setMenuOpen(!menuOpen)} 
        className="brutal-btn nav-mobile-menu-btn" 
        style={styles.hamburgerBtn}
      >
        <div style={styles.hamburgerLinesContainer}>
          <div style={{ 
            ...styles.hamburgerLine, 
            transform: menuOpen ? 'rotate(45deg) translate(7px, 7px)' : 'none' 
          }} />
          <div style={{ 
            ...styles.hamburgerLine, 
            opacity: menuOpen ? 0 : 1 
          }} />
          <div style={{ 
            ...styles.hamburgerLine, 
            transform: menuOpen ? 'rotate(-45deg) translate(7px, -7px)' : 'none' 
          }} />
        </div>
      </button>

      {/* Mobile Dropdown Panel Menu */}
      {menuOpen && (
        <div style={styles.mobileDropdown}>
          {/* Nav Links */}
          <div style={styles.mobileLinksGrid}>
            <a href="#services" onClick={(e) => scrollToSection(e, 'services')} style={styles.mobileNavLink}>
              → SERVICES
            </a>
            <a href="#showcase-grid" onClick={(e) => scrollToSection(e, 'showcase-grid')} style={styles.mobileNavLink}>
              → WORK
            </a>
            <a href="#sticker-sandbox" onClick={(e) => scrollToSection(e, 'sticker-sandbox')} style={styles.mobileNavLink}>
              → SANDBOX
            </a>
            <a href="#core-metrics" onClick={(e) => scrollToSection(e, 'core-metrics')} style={styles.mobileNavLink}>
              → STATS
            </a>
            <a href="#experience-timeline" onClick={(e) => scrollToSection(e, 'experience-timeline')} style={styles.mobileNavLink}>
              → HISTORY
            </a>
            <a href="#connect-matrix" onClick={(e) => scrollToSection(e, 'connect-matrix')} style={styles.mobileNavLink}>
              → CONNECT
            </a>
          </div>

          {/* Theme Selector */}
          <div style={styles.mobileThemeWrapper}>
            <span style={styles.mobileThemeLabel}>THEME:</span>
            <div style={styles.mobileThemeGrid}>
              {themesList.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    changeTheme(item.id);
                    setMenuOpen(false);
                  }}
                  className="brutal-btn"
                  style={{
                    ...styles.themeBtn,
                    backgroundColor: item.color,
                    borderWidth: theme === item.id ? '4px' : '2px',
                    padding: '6px 14px',
                    fontSize: '0.8rem',
                    flexGrow: 1
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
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
  },
  
  // Mobile Hamburger Styles
  hamburgerBtn: {
    width: '44px',
    height: '44px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '0',
    backgroundColor: 'var(--theme-primary)',
    cursor: 'pointer',
    margin: 0
  },
  hamburgerLinesContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '5px',
    width: '20px',
    height: '20px'
  },
  hamburgerLine: {
    height: '3px',
    backgroundColor: 'var(--theme-text)',
    width: '100%',
    transition: 'transform var(--transition-fast), opacity var(--transition-fast)'
  },
  
  // Mobile Dropdown Panel
  mobileDropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    width: '100%',
    backgroundColor: 'var(--theme-card-bg)',
    borderBottom: 'var(--border-thick)',
    boxSizing: 'border-box',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    zIndex: 9999,
    boxShadow: '0px 10px 0px #000000'
  },
  mobileLinksGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  mobileNavLink: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.25rem',
    fontWeight: '900',
    color: 'var(--theme-text)',
    textDecoration: 'none',
    letterSpacing: '-0.01em',
    textTransform: 'uppercase'
  },
  mobileThemeWrapper: {
    borderTop: 'var(--border-thin)',
    paddingTop: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  mobileThemeLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    color: 'var(--theme-text)'
  },
  mobileThemeGrid: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  }
};

export default Navbar;