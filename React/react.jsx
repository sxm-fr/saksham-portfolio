import React from 'react';
import { createRoot } from 'react-dom/client';
import ShinyText from './components/ShinyText';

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

// Mount to DOM if root container exists
const container = document.getElementById('react-root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
