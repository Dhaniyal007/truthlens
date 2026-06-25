const MESSAGES = {
  image: 'Scanning for AI generation artifacts...',
  certificate: 'Checking certificate authenticity...',
  video: 'Extracting and analyzing video frames...',
  offer: 'Verifying offer letter authenticity...',
}

export default function Loader({ mode = 'image' }) {
  return (
    <div className="loader-wrap">
      <div className="loader-spinner" />
      <p>{MESSAGES[mode]}</p>
    </div>
  )
}
