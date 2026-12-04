import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import MovingBeamGrid from './components/MovingBeamGrid';
import TextPressure from './components/TextPressure';
import TechText from './components/TechText';
import BlurText from './components/BlurText';
import Shuffle from './components/Shuffle';
import TextType from './components/TextType';
import AnimatedContent, { initPageAnimatedContent, triggerPageAnimatedPulse } from './components/AnimatedContent';

export { TextType, AnimatedContent, initPageAnimatedContent, triggerPageAnimatedPulse };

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
        minFontSize={26}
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

export function ThemedHeroQuote() {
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

  return (
    <BlurText
      key={isLight ? 'light' : 'dark'}
      text='"Transforming complex algorithms into elegant logic, and raw data into powerful insights."'
      delay={45}
      animateBy="words"
      direction="top"
      trigger="load"
      stepDuration={0.32}
      blur={10}
      distance={20}
      color={isLight ? '#2B1A11' : '#8892b0'}
      className="hero-quote-blur"
      style={{
        justifyContent: 'center',
        textAlign: 'center',
        fontStyle: 'italic',
        fontSize: '1.1rem',
        maxWidth: '650px',
        margin: '10px auto 0 auto',
        lineHeight: 1.5
      }}
    />
  );
}

export const ThemedTextPressure = ThemedHeroTitle;

export function ProjectsHeader() {
  const [themeTick, setThemeTick] = useState(0);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setThemeTick((t) => t + 1);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatedContent
      key={`projects-hdr-${themeTick}`}
      distance={100}
      direction="vertical"
      duration={0.8}
      ease="power3.out"
      blur={0}
      stagger={0.08}
      threshold={0.1}
      className="projects-header"
    >
      <div className="projects-header-block">
        <div className="intro-dot-matrix-bg" aria-hidden="true"></div>
        <div className="intro-title-wrapper">
          <h2>Projects</h2>
          <div className="intro-dots-pattern" aria-hidden="true">
            <span className="dot"></span><span className="dot"></span><span className="dot"></span><span className="dot"></span>
            <span className="dot"></span><span className="dot active"></span><span className="dot"></span><span className="dot"></span>
            <span className="dot"></span><span className="dot"></span><span className="dot active"></span><span className="dot"></span>
            <span className="dot"></span><span className="dot"></span><span className="dot"></span><span className="dot"></span>
          </div>
        </div>
        <p className="projects-subtitle">A curated selection of engineering experiments and creative builds.</p>
      </div>
    </AnimatedContent>
  );
}

export function NavNameTextType() {
  const [isLight, setIsLight] = useState(() => {
    return typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light';
  });
  const [themeTick, setThemeTick] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Only appear once the page has loaded, with an intentional entrance delay
    const startTyping = () => {
      setTimeout(() => setIsReady(true), 400);
    };

    if (document.readyState === 'complete') {
      startTyping();
    } else {
      window.addEventListener('load', startTyping, { once: true });
      const fallback = setTimeout(startTyping, 1000);
      return () => {
        window.removeEventListener('load', startTyping);
        clearTimeout(fallback);
      };
    }
  }, []);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const currentLight = document.documentElement.getAttribute('data-theme') === 'light';
      setIsLight(currentLight);
      setThemeTick((t) => t + 1);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <TextType
      key={`nav-name-${themeTick}`}
      text={["Saksham"]}
      as="span"
      typingSpeed={75}
      initialDelay={200}
      pauseDuration={9999999}
      deletingSpeed={50}
      deleteMode="backspace"
      typeEffect="fade"
      mistakes={0}
      loop={false}
      showCursor={false}
      cursorGlide={false}
    />
  );
}

export function ThemedShuffleNavText({ text, delay = 0 }) {
  const [isLight, setIsLight] = useState(() => {
    return typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light';
  });
  const [themeTick, setThemeTick] = useState(0);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const currentLight = document.documentElement.getAttribute('data-theme') === 'light';
      setIsLight(currentLight);
      setThemeTick(t => t + 1);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <Shuffle
      key={`${text}-${themeTick}`}
      text={text}
      tag="span"
      shuffleDirection="down"
      duration={0.35}
      maxDelay={delay}
      stagger={0.025}
      shuffleTimes={2}
      animationMode="sequence"
      scrambleCharset="!@#$&*0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
      triggerOnce={false}
      triggerOnHover={true}
      color="currentColor"
      style={{
        display: 'inline-block',
        fontFamily: 'inherit',
        fontSize: 'inherit',
        fontWeight: 'inherit',
        letterSpacing: 'inherit',
        textTransform: 'inherit'
      }}
    />
  );
}

// Mount Themed TextPressure / TechText for "Engineering Intelligence" into #hero-title-root
const heroTitleContainer = document.getElementById('hero-title-root');
if (heroTitleContainer) {
  createRoot(heroTitleContainer).render(
    <React.StrictMode>
      <ThemedHeroTitle />
    </React.StrictMode>
  );
}

// Mount Themed Hero Quote into #hero-quote-root
const heroQuoteContainer = document.getElementById('hero-quote-root');
if (heroQuoteContainer) {
  createRoot(heroQuoteContainer).render(
    <React.StrictMode>
      <ThemedHeroQuote />
    </React.StrictMode>
  );
}

// Mount Projects Header into #projects-header-root
const projectsHeaderContainer = document.getElementById('projects-header-root');
if (projectsHeaderContainer) {
  createRoot(projectsHeaderContainer).render(
    <React.StrictMode>
      <ProjectsHeader />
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

// Mount Themed TextType for "Saksham" into #nav-name-root
const navNameContainer = document.getElementById('nav-name-root');
if (navNameContainer) {
  createRoot(navNameContainer).render(
    <React.StrictMode>
      <NavNameTextType />
    </React.StrictMode>
  );
}

// Mount Themed Shuffle for status bar texts into all .nav-shuffle-text elements
document.querySelectorAll('.nav-shuffle-text').forEach((el, index) => {
  const text = el.getAttribute('data-text') || el.textContent.trim();
  if (text) {
    createRoot(el).render(
      <React.StrictMode>
        <ThemedShuffleNavText
          text={text}
          delay={index * 0.04}
        />
      </React.StrictMode>
    );
  }
});

// Initialize AnimatedContent effects across page sections (entering, reloading, switching, scrolling)
initPageAnimatedContent();
