import React from 'react';

const Footer = () => {
  const socialLinks = [
    { name: 'GITHUB', url: 'https://github.com', color: 'var(--theme-primary)' },
    { name: 'LINKEDIN', url: 'https://linkedin.com', color: 'var(--theme-secondary)' },
    { name: 'BEHANCE', url: 'https://behance.net', color: 'var(--theme-accent)' },
    { name: 'EMAIL', url: 'mailto:mail@domain.com', color: '#FFFFFF' }
  ];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer style={styles.footerContainer}>
      <div style={styles.topSplit}>
        {/* Branding Logo & Info */}
        <div style={styles.brandingBlock}>
          <div style={styles.logoBox}>
            <span style={styles.logoText}>TYPO__STACK</span>
          </div>
          <p style={styles.brandParagraph}>
            Typography-focused frontend development and graphic design systems built to perform.
          </p>
        </div>

        {/* Quick Links Column */}
        <div style={styles.linksBlock}>
          <span style={styles.blockTitle}>[QUICK LINKS]</span>
          <div style={styles.linksGrid}>
            <a href="#showcase-grid" onClick={(e) => scrollToSection(e, 'showcase-grid')} style={styles.footerLink}>WORK</a>
            <a href="#services" onClick={(e) => scrollToSection(e, 'services')} style={styles.footerLink}>SERVICES</a>
            <a href="#sticker-sandbox" onClick={(e) => scrollToSection(e, 'sticker-sandbox')} style={styles.footerLink}>SANDBOX</a>
            <a href="#core-metrics" onClick={(e) => scrollToSection(e, 'core-metrics')} style={styles.footerLink}>METRICS</a>
            <a href="#connect-matrix" onClick={(e) => scrollToSection(e, 'connect-matrix')} style={styles.footerLink}>CONNECT</a>
          </div>
        </div>

        {/* Social Channels column */}
        <div style={styles.socialsBlock}>
          <span style={styles.blockTitle}>[FOLLOW ME]</span>
          <div style={styles.socialsList}>
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn"
                style={{
                  ...styles.socialBtn,
                  backgroundColor: social.color,
                  boxShadow: 'var(--shadow-distance-secondary) var(--shadow-distance-secondary) 0px var(--theme-text)'
                }}
              >
                {social.name} ↗
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Bottom Metadata Bar */}
      <div style={styles.bottomBar}>
        <div style={styles.bottomLeft}>
          © 2026 TYPO__STACK. ALL RIGHTS RESERVED.
        </div>
        <div style={styles.bottomRight}>
          <span style={styles.pulseDot}></span>
          <span style={styles.statusLabel}>STATUS // AVAILABLE FOR WORK</span>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footerContainer: {
    width: '100%',
    backgroundColor: 'var(--theme-card-bg)',
    color: 'var(--theme-text)',
    borderTop: 'var(--border-thick)',
    marginTop: '64px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  },
  topSplit: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '48px',
    padding: '48px 24px',
    boxSizing: 'border-box',
    width: '100%',
    justifyContent: 'space-between'
  },
  brandingBlock: {
    flex: '2 1 300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    alignItems: 'flex-start'
  },
  logoBox: {
    border: 'var(--border-thin)',
    backgroundColor: 'var(--theme-text)',
    padding: '6px 12px',
    transform: 'rotate(1deg)'
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontWeight: '900',
    color: 'var(--theme-bg)',
    letterSpacing: '0.05em'
  },
  brandParagraph: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    lineHeight: '1.5',
    margin: 0,
    maxWidth: '340px',
    opacity: 0.9
  },
  linksBlock: {
    flex: '1 1 150px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  blockTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
    opacity: 0.8
  },
  linksGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  footerLink: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    color: 'var(--theme-text)',
    textDecoration: 'none',
    transition: 'color var(--transition-fast)',
    alignSelf: 'flex-start'
  },
  socialsBlock: {
    flex: '1 1 200px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  socialsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px'
  },
  socialBtn: {
    padding: '6px 12px',
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    color: '#000000',
    border: 'var(--border-thin)',
    cursor: 'pointer',
    margin: 0
  },
  bottomBar: {
    borderTop: 'var(--border-thin)',
    padding: '20px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem'
  },
  bottomLeft: {
    fontWeight: 'bold',
    opacity: 0.8
  },
  bottomRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontWeight: 'bold'
  },
  pulseDot: {
    width: '8px',
    height: '8px',
    backgroundColor: '#00FF66',
    borderRadius: '50%',
    display: 'inline-block'
  },
  statusLabel: {
    letterSpacing: '0.05em'
  }
};

export default Footer;
