import { useState } from 'react'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import HeroBanner from './components/HeroBanner'
import ModePicker from './components/ModePicker'
import UploadZone from './components/UploadZone'
import ResultCard from './components/ResultCard'
import RecentScans from './components/RecentScans'
import Loader from './components/Loader'
import { analyzeMedia } from './utils/analyzeMedia'

export default function App() {
  const [activeMode, setActiveMode] = useState('image')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const [recentScans, setRecentScans] = useState([])
  const [activePage, setActivePage] = useState('home')

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile)
    setResult(null)
    if (activeMode !== 'video') {
      setPreview(URL.createObjectURL(selectedFile))
    } else {
      setPreview(null)
    }
  }

  const handleAnalyze = async () => {
    if (!file) return
    setAnalyzing(true)
    setResult(null)
    try {
      const analysisResult = await analyzeMedia(file, activeMode)
      setResult(analysisResult)
      setRecentScans(prev => [{
        id: Date.now(),
        name: file.name,
        mode: activeMode,
        verdict: analysisResult.verdict,
        confidence: analysisResult.confidence,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }, ...prev.slice(0, 7)])
    } catch (err) {
      setResult({ error: err.message || 'Analysis failed. Check your API key.' })
    }
    setAnalyzing(false)
  }

  const handleReset = () => {
    setFile(null)
    setPreview(null)
    setResult(null)
  }

  return (
    <div className="app-wrapper">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-area">
        <TopBar />
        <div className="content-grid">
          <div className="content-left">
            <HeroBanner scansCount={recentScans.length} />
            <ModePicker activeMode={activeMode} setActiveMode={(mode) => { setActiveMode(mode); handleReset() }} />
            <UploadZone
              activeMode={activeMode}
              onFileSelect={handleFileSelect}
              file={file}
              preview={preview}
              onAnalyze={handleAnalyze}
              onReset={handleReset}
              analyzing={analyzing}
            />
            {analyzing && <Loader mode={activeMode} />}
            {result && !analyzing && <ResultCard result={result} mode={activeMode} />}
          </div>
          <div className="content-right">
            <RecentScans scans={recentScans} />
          </div>
        </div>
      </div>
    </div>
  )
}
