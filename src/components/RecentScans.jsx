const MODE_ICONS = {
  image: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  certificate: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>,
  video: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  offer: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
}

const VERDICT_BADGE = {
  'AI Generated': { bg: '#FFE8E8', color: '#FF6B6B' },
  'AI Edited':    { bg: '#FFE8E8', color: '#FF6B6B' },
  'Real':         { bg: '#E8F5E9', color: '#2E7D32' },
  'Uncertain':    { bg: '#FFF3D6', color: '#B45309' },
  'Likely Fake':  { bg: '#FFE8E8', color: '#FF6B6B' },
  'Likely Real':  { bg: '#E8F5E9', color: '#2E7D32' },
  'Deepfake/AI':  { bg: '#FFE8E8', color: '#FF6B6B' },
  'Authentic':    { bg: '#E8F5E9', color: '#2E7D32' },
  'Suspicious':   { bg: '#FFF3D6', color: '#B45309' },
}

export default function RecentScans({ scans }) {
  const fakeCount = scans.filter(s => ['AI Generated','AI Edited','Likely Fake','Deepfake/AI','Suspicious'].includes(s.verdict)).length
  const realCount = scans.filter(s => ['Real','Likely Real','Authentic'].includes(s.verdict)).length

  return (
    <>
      <div className="recent-card">
        <div className="recent-card-header">
          <h3>Recent Scans</h3>
          <span>{scans.length} total</span>
        </div>
        {scans.length === 0 ? (
          <div className="empty-scans">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <p>No scans yet.<br/>Upload a file to get started.</p>
          </div>
        ) : (
          scans.map(s => {
            const badge = VERDICT_BADGE[s.verdict] || { bg: '#EDE9FF', color: '#6C35DE' }
            return (
              <div key={s.id} className="scan-item">
                <div className={`scan-mode-icon ${s.mode}`}>{MODE_ICONS[s.mode]}</div>
                <div className="scan-info">
                  <p>{s.name}</p>
                  <small>{s.time} · {s.confidence}% confidence</small>
                </div>
                <span className="scan-badge" style={{ background: badge.bg, color: badge.color }}>{s.verdict}</span>
              </div>
            )
          })
        )}
      </div>

      <div className="stats-card">
        <h3>Session Stats</h3>
        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-box-value">{scans.length}</span>
            <span className="stat-box-label">Total Scans</span>
          </div>
          <div className="stat-box coral-bg">
            <span className="stat-box-value">{fakeCount}</span>
            <span className="stat-box-label">Fakes Found</span>
          </div>
          <div className="stat-box" style={{ background: '#E8F5E9' }}>
            <span className="stat-box-value" style={{ color: '#2E7D32' }}>{realCount}</span>
            <span className="stat-box-label">Verified Real</span>
          </div>
          <div className="stat-box gold-bg">
            <span className="stat-box-value">{scans.length - fakeCount - realCount}</span>
            <span className="stat-box-label">Uncertain</span>
          </div>
        </div>
      </div>
    </>
  )
}