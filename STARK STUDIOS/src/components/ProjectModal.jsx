import React, { useEffect } from 'react';

const ProjectModal = ({ project, onClose }) => {
  // Listen for the escape key to close the modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    
    // Disable body scroll when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div 
        className="brutal-card" 
        style={styles.modalContent} 
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking modal itself
      >
        {/* System Bar Window Header */}
        <div style={styles.windowHeader}>
          <div style={styles.headerLeft}>
            <span style={styles.dot}></span>
            <span style={styles.dot}></span>
            <span style={styles.windowTitle}>SYS_INSPECT // CASE_STUDY_{project.id}</span>
          </div>
          <button style={styles.closeBtnIcon} onClick={onClose}>[X]</button>
        </div>

        {/* Modal Scrollable Core Area */}
        <div style={styles.scrollContainer}>
          {/* Hero Section of Modal */}
          <div style={styles.modalHero}>
            <div style={styles.categoryBadgeRow}>
              <span style={styles.categoryBadge}>{project.category}</span>
              <span style={styles.statusBadge}>STATUS: DEPLOYED</span>
            </div>
            <h2 style={styles.modalTitle}>{project.title}</h2>
            <p style={styles.descriptionText}>{project.description || "Production-grade digital artifact engineered with high performance and rigid spatial layout geometry."}</p>
          </div>

          {/* Interactive Graphic Preview (Chunky Window) */}
          <div style={styles.previewContainer}>
            <div style={styles.previewHeader}>
              <span style={styles.previewHeaderLabel}>LIVE_PREVIEW_sandbox.exe</span>
            </div>
            <div style={styles.previewWrapper}>
              {project.renderPreview()}
            </div>
          </div>

          {/* Deep Case Analysis Split Grid */}
          <div style={styles.detailsGrid}>
            <div style={styles.detailsCell}>
              <div style={styles.cellHeader}>[01 // TECHNICAL_CHALLENGE]</div>
              <p style={styles.cellText}>
                {project.problem || "Designing modular component systems that prevent styling drift and maintain persistent mechanical displacement feedback under rapid viewport size changes."}
              </p>
            </div>

            <div style={styles.detailsCell}>
              <div style={styles.cellHeader}>[02 // ENGINEERED_SOLUTION]</div>
              <p style={styles.cellText}>
                {project.solution || "Leveraging CSS variable matrices integrated directly with React state bindings to achieve lightning-fast render physics and absolute layout containment."}
              </p>
            </div>
          </div>

          {/* System Telemetry Logs */}
          <div style={styles.telemetryBox}>
            <div style={styles.telemetryHeader}>SYSTEM_TELEMETRY // LOG_STREAM</div>
            <div style={styles.telemetryContent}>
              <div style={styles.logLine}>&gt; INIT: Mounting detailed case view node [{project.id}]... SUCCESS</div>
              <div style={styles.logLine}>&gt; CORE_STACK: {project.tech.join(', ')}</div>
              <div style={styles.logLine}>&gt; METRIC_LOG: {project.metrics || "LATENCY: 12ms | RENDER_DEPTH: 3 | ERROR_RATE: 0.00%"}</div>
              <div style={styles.logLine}>&gt; COMPILATION: Target asset bundle is fully optimized.</div>
            </div>
          </div>
        </div>

        {/* Footer Actions Panel */}
        <div style={styles.footerActions}>
          <button className="brutal-btn" style={styles.launchBtn} onClick={() => alert(`Launching compiler module for: ${project.title}`)}>
            LAUNCH_LIVE_INTERFACE ↗
          </button>
          <button className="brutal-btn" style={styles.closeBtn} onClick={onClose}>
            CLOSE_INSPECTOR [X]
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    padding: '16px',
    boxSizing: 'border-box',
    backdropFilter: 'blur(4px)',
  },
  modalContent: {
    width: '100%',
    maxWidth: '750px',
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
    padding: 0,
    overflow: 'hidden',
    backgroundColor: 'var(--theme-card-bg)',
    color: 'var(--theme-text)',
    boxShadow: 'var(--shadow-primary)',
  },
  windowHeader: {
    height: '40px',
    backgroundColor: '#000000',
    color: '#FFFFFF',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 16px',
    borderBottom: 'var(--border-thick)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  dot: {
    width: '8px',
    height: '8px',
    backgroundColor: '#FFFFFF',
    borderRadius: '50%',
  },
  windowTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    marginLeft: '8px',
  },
  closeBtnIcon: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#FFFFFF',
    cursor: 'pointer',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    padding: '4px',
  },
  scrollContainer: {
    padding: '32px',
    overflowY: 'auto',
    flexGrow: 1,
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  modalHero: {
    borderLeft: 'var(--border-thick)',
    paddingLeft: '16px',
  },
  categoryBadgeRow: {
    display: 'flex',
    gap: '12px',
    marginBottom: '12px',
  },
  categoryBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    border: 'var(--border-thin)',
    padding: '2px 8px',
    backgroundColor: 'var(--theme-primary)',
    color: '#000000',
  },
  statusBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    border: 'var(--border-thin)',
    padding: '2px 8px',
    backgroundColor: 'var(--theme-bg)',
    color: 'var(--theme-text)',
  },
  modalTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-h1)',
    fontWeight: '900',
    lineHeight: '1.0',
    margin: '0 0 12px 0',
  },
  descriptionText: {
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    lineHeight: '1.5',
    margin: 0,
    opacity: 0.9,
  },
  previewContainer: {
    border: 'var(--border-thick)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  previewHeader: {
    height: '28px',
    backgroundColor: 'var(--theme-text)',
    color: 'var(--theme-bg)',
    display: 'flex',
    alignItems: 'center',
    padding: '0 12px',
  },
  previewHeaderLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    fontWeight: 'bold',
  },
  previewWrapper: {
    padding: '0px',
    border: 'none',
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  detailsCell: {
    border: 'var(--border-thin)',
    padding: '16px',
    backgroundColor: 'var(--theme-bg)',
  },
  cellHeader: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: 'var(--theme-accent)',
    marginBottom: '8px',
  },
  cellText: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.85rem',
    lineHeight: '1.5',
    margin: 0,
    color: 'var(--theme-text)',
  },
  telemetryBox: {
    border: 'var(--border-thin)',
    backgroundColor: '#000000',
    color: '#00FF66',
    padding: '16px',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
  },
  telemetryHeader: {
    borderBottom: '1px solid #00FF66',
    paddingBottom: '8px',
    marginBottom: '8px',
    fontWeight: 'bold',
  },
  telemetryContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    lineHeight: '1.4',
  },
  logLine: {
    whiteSpace: 'pre-wrap',
  },
  footerActions: {
    padding: '20px 32px',
    borderTop: 'var(--border-thick)',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
    backgroundColor: 'var(--theme-bg)',
  },
  launchBtn: {
    backgroundColor: 'var(--theme-primary)',
    color: '#000000',
    cursor: 'pointer',
    margin: 0,
  },
  closeBtn: {
    backgroundColor: 'var(--theme-card-bg)',
    color: 'var(--theme-text)',
    cursor: 'pointer',
    margin: 0,
  }
};

export default ProjectModal;
