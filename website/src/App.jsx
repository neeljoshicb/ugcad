import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Samples from './components/Samples';
import Builder from './components/Builder';

function App() {

  // Simple scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    // Assuming components might add 'reveal' class to elements. 
    // Since my components have inline styles, I'll just use this global hook to add opacity classes if I had them.
    // The Hero uses animation on load. Samples/Builder are static for now or can use the same class.
    // Let's actually add the class 'reveal' to sections in components to trigger.
  }, []);

  return (
    <div className="App">
      <Hero />
      <Samples />
      <Builder />

      <footer style={{
        padding: '2rem', textAlign: 'center', fontSize: '0.875rem',
        color: '#888', borderTop: '1px solid #eee'
      }}>
        <p>© 2026 UGC Ad Builder. Powered by Gemini 3.0.</p>
      </footer>
    </div>
  );
}

export default App;
