import React from 'react';

const Hero = () => {
  return (
    <section style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      overflow: 'hidden',
      textAlign: 'center',
      padding: '4rem 1rem'
    }}>
      {/* Corner Thumbnails */}
      <div className="thumbnail topleft" style={{ 
        position: 'absolute', top: '10%', left: '5%', 
        width: '120px', height: '180px', 
        background: 'linear-gradient(45deg, #FF9A9E 0%, #FECFEF 99%, #FECFEF 100%)',
        borderRadius: '16px', opacity: 0.6, transform: 'rotate(-6deg)',
        transition: 'all 0.4s ease'
      }}></div>
      <div className="thumbnail topright" style={{ 
        position: 'absolute', top: '15%', right: '8%', 
        width: '120px', height: '180px', 
        background: 'linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)',
        borderRadius: '16px', opacity: 0.6, transform: 'rotate(8deg)',
        transition: 'all 0.4s ease'
      }}></div>
      <div className="thumbnail bottomleft" style={{ 
        position: 'absolute', bottom: '15%', left: '8%', 
        width: '140px', height: '200px', 
        background: 'linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%)',
        borderRadius: '16px', opacity: 0.6, transform: 'rotate(4deg)',
        transition: 'all 0.4s ease'
      }}></div>
      <div className="thumbnail bottomright" style={{ 
        position: 'absolute', bottom: '10%', right: '5%', 
        width: '130px', height: '190px', 
        background: 'linear-gradient(to right, #f78ca0 0%, #f9748f 19%, #fd868c 60%, #fe9a8b 100%)',
        borderRadius: '16px', opacity: 0.6, transform: 'rotate(-4deg)',
        transition: 'all 0.4s ease'
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="badge reveal" style={{ animationDelay: '0.1s' }}>
          Powered by Gemini 3.0, n8n, NanoBanana, and Veo3.1
        </div>
        
        <h1 className="title-display reveal" style={{ animationDelay: '0.2s', marginBottom: '1.5rem' }}>
          UGC Ads That Slap
        </h1>
        
        <p className="text-subhead reveal" style={{ animationDelay: '0.3s', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          An AI-powered creative studio that turns ideas into high-converting video assets in seconds.
        </p>
        
        <div className="stats reveal" style={{ 
          display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '3rem',
          fontSize: '0.9rem', fontWeight: 600, color: '#444', animationDelay: '0.4s'
        }}>
          <span>10x Faster Creation</span>
          <span style={{ color: '#ddd' }}>•</span>
          <span>95% Higher Engagement</span>
          <span style={{ color: '#ddd' }}>•</span>
          <span>50k+ Ads Created</span>
        </div>
        
        <div className="actions reveal" style={{ animationDelay: '0.5s', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => document.getElementById('builder').scrollIntoView({ behavior: 'smooth'})}>
            Start Creating Free
          </button>
          <button className="btn btn-secondary" onClick={() => document.getElementById('samples').scrollIntoView({ behavior: 'smooth'})}>
            View Examples
          </button>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.5, fontSize: '0.8rem' }}>
        Scroll to Get Started ↓
      </div>

      <style>{`
        .thumbnail:hover {
          opacity: 0.8 !important;
          transform: scale(1.05) rotate(0deg) !important;
          z-index: 5;
        }
      `}</style>
    </section>
  );
};

export default Hero;
