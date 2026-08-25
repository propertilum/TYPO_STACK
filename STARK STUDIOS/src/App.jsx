import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Showcase from './components/Showcase';
import Playground from './components/Playground';
import BentoStats from './components/BentoStats';
import ExperienceTimeline from './components/ExperienceTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div style={styles.appContainer}>
        <Navbar />

        <main style={styles.mainContent}>
          <Hero />
          <Marquee />
          <Services />
          <Showcase />
          <Playground />
          <BentoStats />
          <ExperienceTimeline />
          <Contact />
        </main>

        <Footer />
        <SpeedInsights />
      </div>
    </ThemeProvider>
  );
}

// --- Layout wrappers to ensure everything stays inside our rigid grid system ---
const styles = {
  appContainer: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
  },
  mainContent: {
    flex: 1,
    width: '100%',
    maxWidth: '1200px', /* Keeps the portfolio cleanly centered on massive screens */
    margin: '0 auto',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
};

export default App;