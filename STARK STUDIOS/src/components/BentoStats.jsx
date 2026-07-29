import React from 'react';

const BentoStats = () => {
  return (
    <section id="core-metrics" style={styles.bentoSection}>
      <div style={styles.headerBlock}>
        <h2 style={styles.sectionTitle}>OVERVIEW // Skills & Experience</h2>
        <p style={styles.sectionSubtitle}>A clean snapshot of my technical toolkit, career milestones, and design experience.</p>
      </div>

      {/* THE BENTO GRID MATRIX MAPPING */}
      <div className="bento-grid">
        
        {/* CELL 1: CORE TECH STACK (LARGE TARGET CELL) */}
        <div className="brutal-card" style={{ ...styles.gridCell, gridArea: 'tech' }}>
          <div style={styles.cellHeader}>[MY TOOLKIT]</div>
          <div style={styles.techWrapper}>
            {['MONGODB', 'EXPRESS.JS', 'REACT', 'NODE.JS', 'TYPESCRIPT', 'CSS_TOKENS', 'GRAPHICS', 'TYPOGRAPHY'].map((tech) => (
              <span key={tech} style={styles.bentoBadge}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CELL 2: LOCAL RUNTIME STATUS (TALL SPEC CELL) */}
        <div className="brutal-card" style={{ ...styles.gridCell, gridArea: 'status', backgroundColor: 'var(--theme-text)', color: 'var(--theme-bg)' }}>
          <div style={{ ...styles.cellHeader, color: 'var(--theme-bg)' }}>[CODE QUALITY]</div>
          <div style={styles.runtimeContent}>
            <div style={styles.massiveStat}>99.9%</div>
            <p style={styles.monoTextSmall}>CLEAN DESIGN AND HIGH PERFORMANCE ACROSS ALL SHIPPED WEB APPLICATIONS.</p>
          </div>
        </div>

        {/* CELL 3: CURRENT OPERATIONAL GRID (WIDE CELL) */}
        <div className="brutal-card" style={{ ...styles.gridCell, gridArea: 'focus', borderLeft: '8px solid var(--theme-secondary)' }}>
          <div style={styles.cellHeader}>[CURRENT FOCUS]</div>
          <h3 style={styles.focusHeadline}>ENGINEERING HIGH-PERFORMANCE WEB APPLICATIONS ACROSS ANY DESIGN STYLE, WITH A SIGNATURE FOCUS ON BOLD TYPOGRAPHY.</h3>
        </div>

        {/* CELL 4: METRIC ARTIFACT A */}
        <div className="brutal-card" style={{ ...styles.gridCell, gridArea: 'metricA', backgroundColor: 'var(--theme-primary)', color: '#000000' }}>
          <div style={{ ...styles.cellHeader, color: '#000000' }}>[PROJECTS SHIPPED]</div>
          <div style={styles.statRow}>
            <span style={styles.statNumber}>15+</span>
            <span style={styles.statLabel}>SHIPPED SITES</span>
          </div>
        </div>

        {/* CELL 5: METRIC ARTIFACT B */}
        <div className="brutal-card" style={{ ...styles.gridCell, gridArea: 'metricB', backgroundColor: 'var(--theme-accent)', color: '#000000' }}>
          <div style={{ ...styles.cellHeader, color: '#000000' }}>[EXPERIENCE]</div>
          <div style={styles.statRow}>
            <span style={styles.statNumber}>3+</span>
            <span style={styles.statLabel}>YEARS ACTIVE</span>
          </div>
        </div>

      </div>
    </section>
  );
};

// --- Bento Asymmetric Grid Engine Styles Matrix ---
const styles = {
  bentoSection: {
    padding: '32px 0 64px 0',
    width: '100%',
    boxSizing: 'border-box',
  },
  headerBlock: {
    borderLeft: 'var(--border-thick)',
    paddingLeft: '16px',
    marginBottom: '32px',
  },
  sectionTitle: {
    fontSize: 'var(--text-h1)',
    color: 'var(--theme-text)',
  },
  sectionSubtitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-small)',
    color: 'var(--theme-text)',
    marginTop: '4px',
  },
  gridCell: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '160px',
    boxSizing: 'border-box',
  },
  cellHeader: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    opacity: 0.8,
    marginBottom: '16px',
    letterSpacing: '0.05em',
  },
  techWrapper: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  bentoBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    border: 'var(--border-thin)',
    padding: '6px 12px',
    backgroundColor: 'var(--theme-card-bg)',
    color: 'var(--theme-text)',
    boxShadow: '2px 2px 0px var(--theme-text)',
  },
  runtimeContent: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    flexGrow: 1,
  },
  massiveStat: {
    fontSize: '3.5rem',
    fontFamily: 'var(--font-display)',
    fontWeight: '900',
    letterSpacing: '-0.03em',
    lineHeight: '1',
    color: 'var(--theme-bg)',
  },
  monoTextSmall: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    marginTop: '8px',
    lineHeight: '1.4',
  },
  focusHeadline: {
    fontSize: '1.4rem',
    fontWeight: '900',
    color: 'var(--theme-text)',
    lineHeight: '1.2',
    margin: 0,
    letterSpacing: '-0.01em',
    textTransform: 'uppercase',
  },
  statRow: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    flexGrow: 1,
  },
  statNumber: {
    fontSize: '3.5rem',
    fontFamily: 'var(--font-display)',
    fontWeight: '900',
    lineHeight: '0.9',
  },
  statLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    marginTop: '4px',
    letterSpacing: '0.05em',
  },
};

export default BentoStats;