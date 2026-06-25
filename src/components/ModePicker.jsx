const MODES = [
  {
    id: 'image',
    color: 'purple',
    label: 'AI Image',
    sub: 'Detect AI-generated photos',
    badge: 'JPG/PNG',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
  },
  {
    id: 'certificate',
    color: 'gold',
    label: 'Certificate',
    sub: 'Spot fake certificates',
    badge: 'IMG/PDF',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
  },
  {
    id: 'video',
    color: 'coral',
    label: 'Deepfake Video',
    sub: 'Analyze video frames',
    badge: 'MP4/WEBM',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
  },
  {
    id: 'offer',
    color: 'teal',
    label: 'Offer Letter',
    sub: 'Verify job offer letters',
    badge: 'IMG/PDF',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
  },
]

export default function ModePicker({ activeMode, setActiveMode }) {
  return (
    <div className="mode-section">
      <h2>Select Detection Mode</h2>
      <div className="mode-cards">
        {MODES.map(m => (
          <div
            key={m.id}
            className={`mode-card ${m.color} ${activeMode === m.id ? 'active' : 'inactive'}`}
            onClick={() => setActiveMode(m.id)}
          >
            <div className="mode-card-icon">{m.icon}</div>
            <span className="mode-card-label">{m.label}</span>
            <span className="mode-card-sub">{m.sub}</span>
            <span className="mode-badge">{m.badge}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
