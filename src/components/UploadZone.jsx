import { useRef, useState } from 'react'

const ACCEPT = {
  image: 'image/jpeg,image/png,image/webp',
  certificate: 'image/jpeg,image/png,image/webp,application/pdf',
  video: 'video/mp4,video/webm',
  offer: 'image/jpeg,image/png,image/webp,application/pdf',
}

const LABELS = {
  image: 'Drop an image here',
  certificate: 'Drop a certificate image or PDF',
  video: 'Drop a video file (MP4 / WEBM)',
  offer: 'Drop the offer letter image or PDF',
}

export default function UploadZone({ activeMode, onFileSelect, file, preview, onAnalyze, onReset, analyzing }) {
  const inputRef = useRef()
  const [drag, setDrag] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false)
    const f = e.dataTransfer.files[0]
    if (f) onFileSelect(f)
  }

  const handleChange = (e) => {
    if (e.target.files[0]) onFileSelect(e.target.files[0])
  }

  const modeIcons = {
    image: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
    certificate: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>,
    video: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
    offer: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  }

  const modeLabel = { image: 'Image', certificate: 'Certificate', video: 'Video', offer: 'Offer Letter' }

  return (
    <div className="upload-section">
      <div className="upload-section-header">
        <h3>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          Upload {modeLabel[activeMode]}
        </h3>
      </div>

      {!file ? (
        <div
          className={`upload-dropzone ${drag ? 'dragover' : ''}`}
          onDragOver={e => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
        >
          <div className="upload-dropzone-icon">{modeIcons[activeMode]}</div>
          <p><strong>Click to browse</strong> or drag & drop</p>
          <p>{LABELS[activeMode]}</p>
          <small>Supported: {ACCEPT[activeMode].split(',').join(', ')}</small>
          <input ref={inputRef} type="file" accept={ACCEPT[activeMode]} style={{ display: 'none' }} onChange={handleChange} />
        </div>
      ) : (
        <div className="file-preview-area">
          {preview ? (
            <img src={preview} alt="preview" className="file-preview-img" />
          ) : (
            <div className="file-video-icon">
              {modeIcons[activeMode]}
            </div>
          )}
          <div className="file-preview-info">
            <p>{file.name}</p>
            <small>{(file.size / 1024).toFixed(1)} KB · Ready to analyze</small>
          </div>
        </div>
      )}

      <div className="upload-actions">
        <button className="btn-primary" onClick={onAnalyze} disabled={!file || analyzing}>
          {analyzing ? 'Analyzing...' : '🔍 Analyze Now'}
        </button>
        {file && (
          <button className="btn-secondary" onClick={onReset}>Reset</button>
        )}
      </div>
    </div>
  )
}