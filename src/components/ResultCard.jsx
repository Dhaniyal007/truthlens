const VERDICT_CLASS = {
  'AI Generated': 'danger',
  'AI Edited':    'danger',
  'Real':         'safe',
  'Uncertain':    'warning',
  'Likely Fake':  'danger',
  'Likely Real':  'safe',
  'Deepfake/AI':  'danger',
  'Authentic':    'safe',
  'Suspicious':   'warning',
}

export default function ResultCard({ result, mode }) {
  if (result.error) {
    return (
      <div className="result-card">
        <div className="result-error">⚠️ {result.error}</div>
      </div>
    )
  }

  const cls = VERDICT_CLASS[result.verdict] || 'warning'
  const radius = 36
  const circ = 2 * Math.PI * radius
  const offset = circ - (result.confidence / 100) * circ

  const modeLabel = { image: 'Image Analysis', certificate: 'Certificate Forensics', video: 'Deepfake Detection', offer: 'Offer Letter Verification' }

  return (
    <div className="result-card">
      <div className="result-header">
        <h3>🔍 {modeLabel[mode] || 'Analysis'} Result</h3>
        <span className={`result-verdict-badge badge-${cls}`}>{result.verdict}</span>
      </div>
      <div className="result-body">
        <div className="result-confidence">
          <div className={`confidence-ring ${cls}`}>
            <svg width="88" height="88" viewBox="0 0 88 88">
              <circle className="bg-ring" cx="44" cy="44" r={radius} />
              <circle
                className="fg-ring"
                cx="44" cy="44" r={radius}
                strokeDasharray={circ}
                strokeDashoffset={offset}
              />
            </svg>
            <span className="confidence-value">{result.confidence}%</span>
          </div>
          <span className="confidence-label">Confidence</span>
        </div>
        <div className="result-reasons">
          <h4>Key Findings</h4>
          {Array.isArray(result.reasons) && result.reasons.map((r, i) => (
            <div key={i} className="reason-item">
              <span className={`reason-dot ${cls}`} />
              {r}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}