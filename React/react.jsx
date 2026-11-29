import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import MovingBeamGrid from './components/MovingBeamGrid';
import ShinyText from './components/ShinyText';
import TextPressure from './components/TextPressure';
import TechText from './components/TechText';

export function ThemedHeroTitle() {
  const [isLight, setIsLight] = useState(() => {
    return typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light';
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const currentLight = document.documentElement.getAttribute('data-theme') === 'light';
      setIsLight(currentLight);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return isLight ? (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <TextPressure
        text="Engineering Intelligence"
        flex={false}
        width={true}
        weight={true}
        italic={true}
        alpha={false}
        stroke={false}
        scale={false}
        textColor="#000000"
        pressureColor="#72422A"
        minFontSize={24}
        className="hero-text-pressure"
      />
    </div>
  ) : (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <TechText
        text="Engineering Intelligence"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        color="#ffffff"
        accentColor="#B673EC"
        fontWeight={700}
        fontSize={95}
        align="center"
        letterSpacing={-0.03}
        className="hero-tech-text"
      />
    </div>
  );
}

export const ThemedTextPressure = ThemedHeroTitle;

export default function App() {
  return (
    <div className="react-container">
      <ShinyText
        text="Built with React Bits ✨"
        disabled={false}
        speed={3}
        className="custom-shiny-text"
      />
    </div>
  );
}

// Mount Themed TextPressure for "Engineering Intelligence" into #hero-title-root
const heroTitleContainer = document.getElementById('hero-title-root');
if (heroTitleContainer) {
  createRoot(heroTitleContainer).render(
    <React.StrictMode>
      <ThemedTextPressure />
    </React.StrictMode>
  );
}

// Mount Moving Beam Grid background into #beam-grid-root
const beamGridContainer = document.getElementById('beam-grid-root');
if (beamGridContainer) {
  createRoot(beamGridContainer).render(
    <React.StrictMode>
      <MovingBeamGrid />
    </React.StrictMode>
  );
}

// Mount ShinyText/App into #react-root if present
const reactContainer = document.getElementById('react-root');
if (reactContainer) {
  createRoot(reactContainer).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
