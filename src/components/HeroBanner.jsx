export default function HeroBanner({ scansCount }) {
  return (
    <div className="hero-banner">
      <div className="hero-text">
        <h1>Welcome to TruthLens!</h1>
        <p>Detect AI-generated images, fake certificates, deepfake videos, and fraudulent offer letters instantly.</p>
        <div className="hero-stats">
          <div className="hero-stat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            <span><strong>{scansCount}</strong> scans today</span>
          </div>
          <div className="hero-stat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span><strong>4</strong> detection modes</span>
          </div>
        </div>
      </div>
      <div className="hero-icon-area">
        <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="50" r="38" fill="#F5A62322" stroke="#F5A623" strokeWidth="2"/>
          <circle cx="60" cy="50" r="24" fill="#F5A62333"/>
          <path d="M48 50l8 8 16-16" stroke="#F5A623" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="88" cy="22" r="10" fill="#FF6B6B22" stroke="#FF6B6B" strokeWidth="1.5"/>
          <path d="M85 22h6M88 19v6" stroke="#FF6B6B" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="32" cy="78" r="8" fill="#6C35DE22" stroke="#6C35DE" strokeWidth="1.5"/>
          <path d="M29 78h6" stroke="#6C35DE" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
    </div>
  )
}
