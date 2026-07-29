import React from 'react';

const ExperienceTimeline = () => {
  const historyData = [
    {
      id: 1,
      epoch: '2025 - PRESENT',
      role: 'Frontend Developer (MERN Stack)',
      node: 'TYPO__STACK // LABS',
      payload: 'Building responsive web interfaces, coding interactive UI modules, and pursuing the full-stack MERN roadmap (MongoDB, Express, React, Node) to design complete web apps.'
    },
    {
      id: 2,
      epoch: '2023 - 2025',
      role: 'Graphic Designer',
      node: 'VARIOUS PROJECTS',
      payload: 'Created vector branding marks, print poster assets, high-contrast visual systems, and custom layout graphics for digital and typography media.'
    }
  ];

  return (
    <section id="experience-timeline" style={styles.timelineSection}>
      <div style={styles.headerBlock}>
        <h2 style={styles.sectionTitle}>WORK HISTORY // Experience</h2>
        <p style={styles.sectionSubtitle}>My professional journey, key roles, and major project milestones.</p>
      </div>

      <div className="timeline-container">
        {/* THE VERTICAL NEO-BRUTALIST CENTRAL SPINE LINE */}
        <div className="timeline-spine"></div>

        {historyData.map((event, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={event.id} className="timeline-row">
              {/* LEFT SIDE COLUMN */}
              <div className="timeline-side" style={{ alignItems: isEven ? 'flex-end' : 'stretch', textAlign: isEven ? 'right' : 'left' }}>
                {isEven && (
                  <div className="brutal-card" style={styles.ledgerCard}>
                    <div style={styles.epochBadge}>{event.epoch}</div>
                    <h3 style={styles.roleTitle}>{event.role}</h3>
                    <div style={styles.nodeLabel}>{event.node}</div>
                    <p style={styles.payloadText}>{event.payload}</p>
                  </div>
                )}
              </div>

              {/* CENTRAL DOCKING NODE ANCHOR */}
              <div className="timeline-node-frame">
                <div className="timeline-node"></div>
              </div>

              {/* RIGHT SIDE COLUMN */}
              <div className="timeline-side" style={{ alignItems: !isEven ? 'flex-end' : 'stretch', textAlign: !isEven ? 'left' : 'right' }}>
                {!isEven && (
                  <div className="brutal-card" style={styles.ledgerCard}>
                    <div style={styles.epochBadge}>{event.epoch}</div>
                    <h3 style={styles.roleTitle}>{event.role}</h3>
                    <div style={styles.nodeLabel}>{event.node}</div>
                    <p style={styles.payloadText}>{event.payload}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

// --- Rigid Ledger Grid Layout Style Rules Matrix ---
const styles = {
  timelineSection: {
    padding: '32px 0 80px 0',
    width: '100%',
    boxSizing: 'border-box',
  },
  headerBlock: {
    borderLeft: 'var(--border-thick)',
    paddingLeft: '16px',
    marginBottom: '48px',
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
  ledgerCard: {
    padding: '20px',
    maxWidth: '420px',
    width: '100%',
    boxSizing: 'border-box',
    textAlign: 'left',
  },
  epochBadge: {
    display: 'inline-block',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    backgroundColor: 'var(--theme-text)',
    color: 'var(--theme-bg)',
    padding: '2px 8px',
    marginBottom: '12px',
  },
  roleTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.25rem',
    fontWeight: '900',
    color: 'var(--theme-text)',
    lineHeight: '1.2',
    margin: '0 0 4px 0',
    textTransform: 'uppercase',
  },
  nodeLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    color: 'var(--theme-text)',
    fontWeight: 'bold',
    opacity: 0.8,
    marginBottom: '12px',
  },
  payloadText: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    lineHeight: '1.4',
    color: 'var(--theme-text)',
    margin: 0,
  },
};

export default ExperienceTimeline;