import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import GridScan from './components/GridScan';
import MovingBeamGrid from './components/MovingBeamGrid';
import ShinyText from './components/ShinyText';

export function ThemedGridScan() {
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
    <GridScan
      key="gridscan-light"
      linesColor="#D6BB9A"
      scanColor="#72422A"
      cells={9}
      lineThickness={1}
      lineStyle="solid"
      depth={2.8}
      depthFade={0.7}
      parallax={0.8}
      points={true}
      reflection={0.25}
      shading={0.6}
      scanDirection="forward"
      scanDuration={2.6}
      scanDelay={1.4}
      scanWidth={1.2}
      trail={0.6}
      glow={0.5}
      autoScan={true}
      interactive={true}
      clickEffect="ping"
      lightMode={true}
      enableWebcam={false}
    />
  ) : (
    <GridScan
      key="gridscan-dark"
      linesColor="rgba(182, 115, 236, 0.28)"
      scanColor="#B673EC"
      cells={9}
      lineThickness={1}
      lineStyle="solid"
      depth={3}
      depthFade={0.65}
      parallax={0.8}
      points={true}
      reflection={0.35}
      shading={0.7}
      scanDirection="forward"
      scanDuration={2.4}
      scanDelay={1.6}
      scanWidth={1.2}
      trail={0.6}
      glow={0.8}
      autoScan={true}
      interactive={true}
      clickEffect="ping"
      lightMode={false}
      enableWebcam={false}
    />
  );
}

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

// Mount Themed GridScan background (both Dark & Light modes) into #gridscan-root
const gridScanContainer = document.getElementById('gridscan-root');
if (gridScanContainer) {
  createRoot(gridScanContainer).render(
    <React.StrictMode>
      <ThemedGridScan />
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
