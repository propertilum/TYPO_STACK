import React from 'react';

const ProjectCard = ({ project, onOpenModal }) => {
  return (
    <div 
      className="brutal-card" 
      style={styles.cardLayout}
      onClick={() => onOpenModal(project)}
    >
      {/* Visual Preview Window */}
      {project.renderPreview()}

      {/* Info Frame */}
      <div style={styles.cardInfoFrame}>
        <div>
          <div style={styles.cardHeader}>
            <span style={styles.categoryBadge}>{project.category}</span>
            <div style={{ ...styles.colorIndicator, backgroundColor: project.accent }} />
          </div>
          <h3 style={styles.cardTitle}>{project.title}</h3>
        </div>
        
        <div>
          <div style={styles.techStack}>
            {project.tech.map((techItem, index) => (
              <span key={index} style={styles.techTag}>#{techItem}</span>
            ))}
          </div>

          <button 
            className="brutal-btn" 
            style={styles.inspectBtn}
            onClick={(e) => {
              e.stopPropagation(); // Avoid double triggering
              onOpenModal(project);
            }}
          >
            INSPECT_CASE_STUDY 🔍
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  cardLayout: { 
    display: 'flex', 
    flexDirection: 'column', 
    padding: '0px', 
    overflow: 'hidden', 
    minHeight: '440px',
    cursor: 'pointer',
    transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)'
  },
  cardInfoFrame: { 
    padding: '16px', 
    display: 'flex', 
    flexDirection: 'column', 
    flexGrow: 1, 
    justifyContent: 'space-between',
    backgroundColor: 'var(--theme-card-bg)',
    color: 'var(--theme-text)'
  },
  cardHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: '8px' 
  },
  categoryBadge: { 
    fontFamily: 'var(--font-mono)', 
    fontSize: '0.7rem', 
    fontWeight: 'bold', 
    border: 'var(--border-thin)', 
    padding: '1px 6px', 
    backgroundColor: 'var(--theme-bg)', 
    color: 'var(--theme-text)' 
  },
  colorIndicator: { 
    width: '12px', 
    height: '12px', 
    border: 'var(--border-thin)' 
  },
  cardTitle: { 
    fontFamily: 'var(--font-display)',
    fontSize: '1.2rem', 
    lineHeight: '1.1', 
    fontWeight: '900', 
    color: 'var(--theme-text)', 
    marginBottom: '12px', 
    letterSpacing: '-0.01em',
    textTransform: 'uppercase'
  },
  techStack: { 
    display: 'flex', 
    flexWrap: 'wrap', 
    gap: '6px', 
    borderTop: 'var(--border-thin)', 
    paddingTop: '8px',
    marginBottom: '16px'
  },
  techTag: { 
    fontFamily: 'var(--font-mono)', 
    fontSize: '0.65rem', 
    color: 'var(--theme-text)' 
  },
  inspectBtn: {
    width: '100%',
    textAlign: 'center',
    padding: '8px 12px',
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
    backgroundColor: 'var(--theme-bg)',
    color: 'var(--theme-text)',
    border: 'var(--border-thin)',
    boxShadow: 'var(--shadow-secondary)',
    margin: '0',
    cursor: 'pointer'
  }
};

export default ProjectCard;
