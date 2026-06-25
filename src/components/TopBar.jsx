import { useState } from 'react'

export default function TopBar() {
  const [query, setQuery] = useState('')
  return (
    <div className="topbar">
      <div className="topbar-search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8B8BA7" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search scans..." />
      </div>
      <div className="topbar-right">
        <button className="topbar-icon-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8B8BA7" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </button>
        <div className="topbar-user">
          <div className="topbar-avatar">TL</div>
          <span className="topbar-username">TruthLens</span>
        </div>
      </div>
    </div>
  )
}
