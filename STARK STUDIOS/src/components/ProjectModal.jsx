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
            <span style={styles.windowTitle}>Project Case Study // Details</span>
          </div>
          <button style={styles.closeBtnIcon} onClick={onClose}>[X]</button>
        </div>

        {/* Modal Scrollable Core Area */}
        <div style={styles.scrollContainer}>
          {/* Hero Section of Modal */}
          <div style={styles.modalHero}>
            <div style={styles.categoryBadgeRow}>
              <span style={styles.categoryBadge}>{project.category}</span>
              <span style={styles.statusBadge}>STATUS: COMPLETED</span>
            </div>
            <h2 style={styles.modalTitle}>{project.title}</h2>
            <p style={styles.descriptionText}>{project.description || "Interactive web project designed and built to perform across multiple viewports."}</p>
          </div>

          {/* Interactive Graphic Preview (Chunky Window) */}
          <div style={styles.previewContainer}>
            <div style={styles.previewHeader}>
              <span style={styles.previewHeaderLabel}>Interactive Preview Window</span>
            </div>
            <div style={styles.previewWrapper}>
              {project.renderPreview()}
            </div>
          </div>

          {/* Deep Case Analysis Split Grid */}
          <div style={styles.detailsGrid}>
            <div style={styles.detailsCell}>
              <div style={styles.cellHeader}>[01 // THE CHALLENGE]</div>
              <p style={styles.cellText}>
                {project.problem || "Enforcing clean layout boundaries, responsive column adjustments, and bulletproof user interactions across all browser versions."}
              </p>
            </div>

            <div style={styles.detailsCell}>
              <div style={styles.cellHeader}>[02 // THE SOLUTION]</div>
              <p style={styles.cellText}>
                {project.solution || "Formulating clean, reusable CSS utility mappings combined with modular state hooks to keep performance metrics high."}
              </p>
            </div>
          </div>

          {/* System Telemetry Logs */}
          <div style={styles.telemetryBox}>
            <div style={styles.telemetryHeader}>PROJECT SPECIFICATIONS</div>
            <div style={styles.telemetryContent}>
              <div style={styles.logLine}>&gt; STATUS: Project is fully optimized and deployed.</div>
              <div style={styles.logLine}>&gt; TOOLKIT: {project.tech.join(', ')}</div>
              <div style={styles.logLine}>&gt; SPEED: Fast load times with minimal core bundle weight.</div>
              <div style={styles.logLine}>&gt; STRUCTURE: Clean, semantic, responsive front-end system.</div>
            </div>
          </div>
        </div>

        {/* Footer Actions Panel */}
        <div style={styles.footerActions}>
          <button className="brutal-btn" style={styles.launchBtn} onClick={() => alert(`Redirecting to live page for: ${project.title}`)}>
            Visit Live Project ↗
          </button>
          <button className="brutal-btn" style={styles.closeBtn} onClick={onClose}>
            Close Case Study [X]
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
