import React from 'react';

const Services = () => {
  const serviceItems = [
    {
      id: 1,
      title: 'Frontend Architecture',
      description: 'Building fast, high-performance user interfaces. I write clean React and JavaScript code, structure reliable state management, and optimize performance for rapid loading.',
      tags: ['REACT', 'NEXT.JS', 'TYPESCRIPT', 'VITE'],
      accent: 'var(--theme-primary)',
      icon: '⚡'
    },
    {
      id: 2,
      title: 'Graphic Design & Branding',
      description: 'Creating high-contrast print designs, vector logos, layout guides, and poster typography assets for digital and print media.',
      tags: ['ILLUSTRATOR', 'GRAPHIC DESIGN', 'POSTER CORES', 'BRANDING'],
      accent: 'var(--theme-secondary)',
      icon: '🎨'
    },
    {
      id: 3,
      title: 'Design Implementation',
      description: 'Converting visual layouts and poster drafts into pixel-perfect, responsive code. I structure custom property maps, layout alignments, and CSS systems.',
      tags: ['CSS LAYOUTS', 'TYPOGRAPHY CODE', 'RESPONSIVE SYSTEMS', 'CSS TOKENS'],
      accent: 'var(--theme-accent)',
      icon: '⚙️'
    }
  ];

  return (
    <section id="services" style={styles.servicesSection}>
      <div style={styles.headerBlock}>
        <h2 style={styles.sectionTitle}>SERVICES // What I Do</h2>
        <p style={styles.sectionSubtitle}>Clean, high-performance web systems and designs engineered to make an impact.</p>
      </div>

      <div style={styles.cardsGrid}>
        {serviceItems.map((item) => (
          <div key={item.id} className="brutal-card" style={styles.serviceCard}>
            <div style={styles.cardTop}>
              <div style={{ ...styles.iconBox, backgroundColor: item.accent }}>
                {item.icon}
              </div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
            </div>
            
            <p style={styles.cardDescription}>{item.description}</p>
            
            <div style={styles.tagsContainer}>
              {item.tags.map((tag, idx) => (
                <span key={idx} style={styles.tagBadge}>#{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  servicesSection: {
    padding: '32px 0 64px 0',
    width: '100%',
    boxSizing: 'border-box'
  },
  headerBlock: {
    borderLeft: 'var(--border-thick)',
    paddingLeft: '16px',
    marginBottom: '48px'
  },
  sectionTitle: {
    fontSize: 'var(--text-h1)',
    color: 'var(--theme-text)'
  },
  sectionSubtitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-small)',
    color: 'var(--theme-text)',
    marginTop: '4px'
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '32px',
    width: '100%'
  },
  serviceCard: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '280px',
    backgroundColor: 'var(--theme-card-bg)',
    color: 'var(--theme-text)',
    boxSizing: 'border-box',
    padding: '24px'
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '16px'
  },
  iconBox: {
    width: '48px',
    height: '48px',
    border: 'var(--border-thin)',
    boxShadow: '2px 2px 0px var(--theme-text)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '1.5rem',
    color: '#000000'
  },
  cardTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-h3)',
    fontWeight: '900',
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '-0.01em',
    lineHeight: '1.1'
  },
  cardDescription: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    lineHeight: '1.5',
    margin: '0 0 24px 0',
    opacity: 0.9,
    flexGrow: 1
  },
  tagsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    borderTop: 'var(--border-thin)',
    paddingTop: '12px'
  },
  tagBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    color: 'var(--theme-text)'
  }
};

export default Services;
