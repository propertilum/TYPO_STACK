import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const Showcase = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  // Expanded dataset: 8 deep, production-grade detailed architecture items with case studies
  const projectData = [
    {
      id: 1,
      title: 'BRUTALIST INTERFACE ENGINE v2.4',
      category: 'UI-UX',
      tech: ['React', 'CSS Tokens', 'HTML & CSS', 'UI Design'],
      accent: 'var(--theme-primary)',
      description: 'High-contrast structural interface module that enforces rigid layout containment, tactile displacement physics, and multi-theme configuration switches.',
      problem: 'Most web interfaces default to subtle, rounded, low-contrast components that blur layout containers and fail to establish strong typographic hierarchy on multiple screen sizes.',
      solution: 'Constructed a zero-blur, high-contrast, pure-CSS matrix mapping. Built-in shadow displacements and custom-bound interactive variables to maintain hard structural truth.',
      metrics: 'COMPILE_SPEED: 4ms | CORE_DOM_WEIGHT: -30% | FPS_AVG: 60',
      renderPreview: () => (
        <div style={{ ...styles.visualPreview, backgroundColor: 'var(--theme-bg)' }}>
          <div style={styles.mockWindowHeader}>
            <span style={styles.dot}></span><span style={styles.dot}></span>
            <span style={styles.headerTitle}>SYS_VIEW // CORE_KIT</span>
          </div>
          <div style={styles.previewPadding}>
            <div style={styles.flexRowBetween}>
              <button className="brutal-btn" style={styles.microBtnActive}>SYS_ACTIVE</button>
              <span style={styles.monoLabel}>CTRL_ERR: 0%</span>
            </div>
            <div style={styles.dashedWireframeBox}>
              <div style={{ ...styles.wireframeBar, width: '90%', backgroundColor: 'var(--theme-primary)' }}></div>
              <div style={{ ...styles.wireframeBar, width: '65%' }}></div>
              <div style={{ ...styles.wireframeBar, width: '40%' }}></div>
            </div>
            <div style={styles.flexRowGap}>
              <div style={styles.microTag}>#NO_BLUR</div>
              <div style={styles.microTag}>#RAW_DOM</div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'SYNTH SPATIAL COORDINATOR',
      category: 'DEV',
      tech: ['JavaScript', 'Web APIs', 'Math.GL', 'Node.js'],
      accent: 'var(--theme-secondary)',
      description: 'Terminal-inspired vector projection workspace mapping multi-coordinate points in real-time to compute complex canvas rendering matrices.',
      problem: 'Generating coordinate matrix vectors without layout stutters or sub-pixel coordinate misalignments on modern GPU layers.',
      solution: 'Designed a custom mathematical matrix pipeline utilizing Float32 arrays coupled directly with WebGL drawing contexts for raw vector projections.',
      metrics: 'CALCULATION_TIME: 1.2ms | FLOP_COUNT: 2.1M/s | VERTEX_COUNT: 442',
      renderPreview: () => (
        <div style={{ ...styles.visualPreview, backgroundColor: '#000000', color: '#00FF66', fontSize: '0.7rem' }}>
          <div style={styles.mockWindowHeader}>
            <span style={styles.dot}></span><span style={styles.dot}></span>
            <span style={{...styles.headerTitle, color: '#aaa'}}>TERMINAL // MATRIX</span>
          </div>
          <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', lineHeight: '1.3' }}>
            <div>$ npm run initialize:matrix</div>
            <div style={{ color: '#ffffff' }}>&gt; SHADER MAPS LOADED [SUCCESS]</div>
            <div style={{ color: 'var(--theme-secondary)' }}>&gt; VECTOR LOOP: X:442.1 / Y:890.4</div>
            <div style={{ color: '#ff3333' }}>&gt; OVERRIDE NATIVE MARGINS... TRUE</div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'RETRO PULP POSTER CORE',
      category: 'GRAPHICS',
      tech: ['Illustrator', 'Print Tech', 'Halftone Engine'],
      accent: 'var(--theme-accent)',
      description: 'Interactive print-inspired graphic design canvas computing overlay gradients, halftone matrices, and scale offsets dynamically.',
      problem: 'Replicating vintage comic book dot patterns and ink-clash offset layers under live scaling without creating SVG performance bottlenecks.',
      solution: 'Implemented pure CSS repeating-linear halftone grids layered with high-contrast mix-blend-mode elements and math-driven rotate formulas.',
      metrics: 'REPAINT_REFLOW: 0ms | PATTERN_DENSITY: High | BLEND_RATIO: 1.2',
      renderPreview: () => (
        <div style={{ ...styles.visualPreview, backgroundColor: 'var(--theme-accent)', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
          <div style={styles.stripeOverlay}></div>
          <div style={{ fontSize: '4.5rem', fontFamily: 'var(--font-display)', fontWeight: '900', color: '#000000', transform: 'scale(1.2) rotate(-8deg)', zIndex: 2 }}>
            CRASH!
          </div>
          <div style={styles.badgeAbsoluteBottom}>VOL_09 // ED_4</div>
        </div>
      )
    },
    {
      id: 4,
      title: 'TYPO COMPASS DESIGN SYSTEM',
      category: 'UI-UX',
      tech: ['Typography Design', 'CSS Tokens', 'Design Ops'],
      accent: 'var(--theme-text)',
      description: 'Design tokens and typography guidelines governing spacing, layout rhythm, and colors across web applications.',
      problem: 'Maintaining clean typographical grid alignments and responsive font sizing across viewport breaks.',
      solution: 'Created custom typography tokens and style maps to maintain layout rhythm and clean readability.',
      metrics: 'TOKENS_ACTIVE: 42 | DRIFT_FACTOR: 0% | RHYTHM_TEST: Passed',
      renderPreview: () => (
        <div style={{ ...styles.visualPreview, backgroundColor: '#ffffff', color: '#000000' }}>
          <div style={{ ...styles.mockWindowHeader, backgroundColor: '#e5e5e5' }}>
            <span style={{...styles.dot, backgroundColor: '#000'}}></span><span style={{...styles.dot, backgroundColor: '#000'}}></span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', padding: '10px', height: '100%', boxSizing: 'border-box' }}>
            <div style={styles.gridCellBlack}>[SPACING_8]</div>
            <div style={styles.gridCellDashed}>[COMP_GRID]</div>
            <div style={{ backgroundColor: 'var(--theme-primary)', border: '2px solid #000' }}></div>
            <div style={{ border: '2px solid #000', padding: '2px', fontSize: '0.6rem', fontFamily: 'var(--font-mono)' }}>H1: 4.5rem</div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: 'CYBERPUNK AUDIO SYNAPSE',
      category: 'DEV',
      tech: ['Web Audio API', 'React Hooks', 'Vite'],
      accent: 'var(--theme-primary)',
      description: 'High-fidelity audio analyzer analyzing audio frequency buffers and updating visual bar charts dynamically.',
      problem: 'Synchronizing visual SVG charts with high-frequency audio data streams without dropping frames on client machines.',
      solution: 'Leveraged requestAnimationFrame linked directly to a Web Audio API analyzer node, bypassing DOM re-render cycles.',
      metrics: 'SAMPLE_RATE: 44.1kHz | FRAME_DELAY: <8ms | RENDER_FPS: 60',
      renderPreview: () => (
        <div style={{ ...styles.visualPreview, backgroundColor: 'var(--theme-card-bg)' }}>
          <div style={styles.mockWindowHeader}>
            <span style={styles.dot}></span><span style={styles.dot}></span>
            <span style={styles.headerTitle}>FREQ_BARS // ANALYZER</span>
          </div>
          <div style={{ ...styles.previewPadding, display: 'flex', alignItems: 'flex-end', gap: '6px', height: '120px' }}>
            <div style={{ width: '100%', height: '80%', backgroundColor: 'var(--theme-text)' }}></div>
            <div style={{ width: '100%', height: '40%', backgroundColor: 'var(--theme-primary)' }}></div>
            <div style={{ width: '100%', height: '95%', backgroundColor: 'var(--theme-text)' }}></div>
            <div style={{ width: '100%', height: '60%', backgroundColor: 'var(--theme-secondary)' }}></div>
            <div style={{ width: '100%', height: '20%', backgroundColor: 'var(--theme-text)' }}></div>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: 'MERN DATA TRANSACTION API',
      category: 'DEV',
      tech: ['Node.js', 'Express', 'MongoDB', 'React'],
      accent: 'var(--theme-secondary)',
      description: 'MERN-based data transactional ledger displaying backend push, fetch, and database sync activities.',
      problem: 'Handling high-volume database queries and maintaining responsive state updates on client views.',
      solution: 'Designed a clean MongoDB database model and custom Express API endpoints to sync transactional operations.',
      metrics: 'QUEUE_CAP: 1000/s | LATENCY: 22ms | STATUS: 200_OK',
      renderPreview: () => (
        <div style={{ ...styles.visualPreview, backgroundColor: 'var(--theme-bg)' }}>
          <div style={styles.mockWindowHeader}>
            <span style={styles.dot}></span><span style={styles.dot}></span>
          </div>
          <div style={styles.previewPadding}>
            <div style={styles.dataRow}>
              <span style={styles.monoLabel}>FETCH // USER_PACK</span>
              <span style={styles.statusBadgeGreen}>200_OK</span>
            </div>
            <div style={styles.dataRow}>
              <span style={styles.monoLabel}>PUSH // LOG_STREAM</span>
              <span style={styles.statusBadgeGreen}>201_CR</span>
            </div>
            <div style={styles.dataRow}>
              <span style={styles.monoLabel}>SYNC // ASSET_INDEX</span>
              <span style={{...styles.statusBadgeGreen, backgroundColor: 'var(--theme-accent)'}}>PENDING</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 7,
      title: 'VECTOR CLASH PRINT MODULE',
      category: 'GRAPHICS',
      tech: ['InDesign', 'Vector Tech', 'Color Separator'],
      accent: 'var(--theme-accent)',
      description: 'Print-ready design engine computing shape intersection and rotation calculations.',
      problem: 'Computing geometric canvas shapes with complex vector transformations under rotated coordinate bounds.',
      solution: 'Used 2D transform matrices combined with high-contrast color layering to simulate vintage screen printing offsets.',
      metrics: 'TRANSFORM_DEPTH: 4 | COMPLEXITY: O(1) | SHAPE_COUNT: 24',
      renderPreview: () => (
        <div style={{ ...styles.visualPreview, backgroundColor: 'var(--theme-text)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ width: '90px', height: '90px', border: '4px solid var(--theme-bg)', transform: 'rotate(45deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '50px', height: '50px', backgroundColor: 'var(--theme-accent)' }}></div>
          </div>
          <div style={{ position: 'absolute', top: '35px', left: '25px', fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '900', color: 'var(--theme-primary)', mixBlendMode: 'difference' }}>
            GRID MATRIX
          </div>
        </div>
      )
    },
    {
      id: 8,
      title: 'HIGH-CONTRAST MOBILE CORE',
      category: 'UI-UX',
      tech: ['React Native', 'Mobile CSS', 'Style Mappers'],
      accent: 'var(--theme-text)',
      description: 'Mobile-responsive application shell showcasing UI layouts, widgets, and styles for handheld devices.',
      problem: 'Scaling heavy layouts and high-contrast borders onto mobile touchscreens without introducing viewport clipping or overflow issues.',
      solution: 'Engineered a rigid media query parser snapping timeline spines and collapsing grids into a single-column layout model.',
      metrics: 'VIEWPORT_SCALE: 1.0 | TOUCH_DELAY: 0ms | LAYOUT: Contain',
      renderPreview: () => (
        <div style={{ ...styles.visualPreview, backgroundColor: 'var(--theme-bg)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* Mock Mobile Device Bounding Container Layout */}
          <div style={{ width: '120px', height: '150px', border: 'var(--border-thick)', backgroundColor: 'var(--theme-card-bg)', position: 'relative', top: '15px', padding: '8px', boxSizing: 'border-box' }}>
            <div style={{ width: '100%', height: '15px', backgroundColor: 'var(--theme-text)', marginBottom: '8px' }}></div>
            <div style={{ width: '100%', height: '40px', border: 'var(--border-thin)', marginBottom: '8px', backgroundColor: 'var(--theme-primary)' }}></div>
            <div style={{ display: 'flex', gap: '4px' }}>
              <div style={{ width: '30%', height: '12px', border: 'var(--border-thin)' }}></div>
              <div style={{ width: '70%', height: '12px', border: 'var(--border-thin)', backgroundColor: 'var(--theme-secondary)' }}></div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const filteredProjects = activeFilter === 'ALL'
    ? projectData
    : projectData.filter(project => project.category === activeFilter);

  const filters = ['ALL', 'UI-UX', 'DEV', 'GRAPHICS'];

  return (
    <section id="showcase-grid" style={styles.showcaseSection}>
      <div style={styles.headerBlock}>
        <h2 style={styles.sectionTitle}>MY WORK // Project Showcase</h2>
        <p style={styles.sectionSubtitle}>A selection of my recent design and web engineering projects. Click any card to read the full case study.</p>
      </div>

      <div style={styles.filterBar}>
        {filters.map((cat) => {
          let label = cat;
          if (cat === 'UI-UX') label = 'UI/UX Design';
          if (cat === 'DEV') label = 'Web Development';
          if (cat === 'GRAPHICS') label = 'Graphic Design';
          if (cat === 'ALL') label = 'All Projects';
          return (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="brutal-btn"
              style={{
                ...styles.filterTab,
                backgroundColor: activeFilter === cat ? 'var(--theme-text)' : 'var(--theme-card-bg)',
                color: activeFilter === cat ? 'var(--theme-bg)' : 'var(--theme-text)',
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div style={styles.gridContainer}>
        {filteredProjects.map((project) => (
          <ProjectCard 
            key={project.id} 
            project={project} 
            onOpenModal={(proj) => setSelectedProject(proj)} 
          />
        ))}
      </div>

      {/* Conditionally Render Case Study Detail Modal Overlay */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

// --- Rigid Design Layout CSS Architecture Object Arrays ---
const styles = {
  showcaseSection: { padding: '32px 0 64px 0', width: '100%', boxSizing: 'border-box' },
  headerBlock: { borderLeft: 'var(--border-thick)', paddingLeft: '16px', marginBottom: '32px' },
  sectionTitle: { fontSize: 'var(--text-h1)', color: 'var(--theme-text)' },
  sectionSubtitle: { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-small)', color: 'var(--theme-text)', marginTop: '4px' },
  filterBar: { display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '48px' },
  filterTab: { padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', boxShadow: 'var(--shadow-secondary)' },
  gridContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px', width: '100%' },
  
  // Custom Window Visual Previews
  visualPreview: { width: '100%', height: '170px', borderBottom: 'var(--border-thick)', position: 'relative', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  mockWindowHeader: { height: '24px', backgroundColor: '#000000', display: 'flex', alignItems: 'center', padding: '0 8px', gap: '4px' },
  dot: { width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ffffff', display: 'inline-block' },
  headerTitle: { fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: '#888888', marginLeft: '8px', fontWeight: 'bold' },
  previewPadding: { padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1, boxSizing: 'border-box' },
  
  // Micro Component Internal Layout Elements
  flexRowBetween: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  microBtnActive: { fontSize: '0.6rem', padding: '2px 6px', margin: 0, backgroundColor: 'var(--theme-text)', color: 'var(--theme-bg)', border: 'none' },
  monoLabel: { fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--theme-text)', fontWeight: 'bold' },
  dashedWireframeBox: { border: '2px dashed var(--theme-text)', padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px' },
  wireframeBar: { height: '6px', border: '1px solid var(--theme-text)' },
  flexRowGap: { display: 'flex', gap: '6px' },
  microTag: { fontFamily: 'var(--font-mono)', fontSize: '0.6rem', border: '1px solid var(--theme-text)', padding: '1px 4px', color: 'var(--theme-text)' },
  
  // Graphics Graphic Styles
  stripeOverlay: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 2px, transparent 2px, transparent 8px)', pointerEvents: 'none' },
  badgeAbsoluteBottom: { position: 'absolute', bottom: '6px', right: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', fontWeight: 'bold', backgroundColor: '#000000', color: '#ffffff', padding: '2px 6px' },
  
  // White Blueprint Grid Mappings
  gridCellBlack: { backgroundColor: '#000000', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem', fontFamily: 'var(--font-mono)', border: '1px solid #000' },
  gridCellDashed: { border: '2px dashed #000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem', fontFamily: 'var(--font-mono)' },
  
  // Async Data Logs Rows Styles
  dataRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--theme-text)', paddingBottom: '4px' },
  statusBadgeGreen: { fontFamily: 'var(--font-mono)', fontSize: '0.6rem', fontWeight: 'bold', backgroundColor: '#00FF66', color: '#000000', padding: '1px 4px', border: '1px solid #000' }
};

export default Showcase;