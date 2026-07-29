import React from 'react';

const Marquee = () => {
  const marqueeText = "✦ FIGMA ARCHITECTURE ✦ INTERACTIVE UTILITY CODE ✦ NEO-BRUTALIST PARADIGMS ✦ REACT STATE ENGINE ✦ VANILLA JS DRAG/DROP ✦ ";

  return (
    <div style={styles.marqueeContainer}>
      <div style={styles.marqueeTrack}>
        <span>{marqueeText.repeat(4)}</span>
        <span>{marqueeText.repeat(4)}</span>
      </div>
    </div>
  );
};

const styles = {
  marqueeContainer: {
    width: '100%', /* Changed from 100vw to 100% to keep it inside the main page bounds */
    overflow: 'hidden', /* This hides the text slicing off the screen instead of creating a scrollbar */
    backgroundColor: 'var(--theme-text)',
    borderTop: 'var(--border-thick)',
    borderBottom: 'var(--border-thick)',
    padding: '16px 0',
    display: 'flex',
    boxSizing: 'border-box',
    margin: '48px 0',
  },
  marqueeTrack: {
    display: 'flex',
    width: 'max-content',
    gap: '0px',
    animation: 'marqueeScroll 35s linear infinite', /* Slowed down from 20s to 35s */
    fontFamily: 'var(--font-display)',
    fontSize: '1.5rem',
    fontWeight: '900',
    color: 'var(--theme-bg)',
    whiteSpace: 'nowrap',
    letterSpacing: '0.05em',
  }
};

if (typeof document !== 'undefined') {
  // Check if it already exists to avoid duplication on hot-reloads
  if (!document.getElementById('marquee-keyframes')) {
    const styleSheet = document.createElement("style");
    styleSheet.id = 'marquee-keyframes';
    styleSheet.innerText = `
      @keyframes marqueeScroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `;
    document.head.appendChild(styleSheet);
  }
}

export default Marquee;