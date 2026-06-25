const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct'

const PROMPTS = {
  image: `You are an expert AI image forensics analyst. Detect whether this image is AI-generated, AI-edited, or a real unmodified photograph. Be STRICT and SKEPTICAL.

Check for signs from ALL major AI tools:
- Midjourney: dreamy painterly texture, over-saturated colors, perfect lighting, stylized faces
- DALL-E 3 / ChatGPT edits: smooth inpainting seams, unnaturally clean patches, region noise level mismatches, blending artifacts at edit boundaries
- Stable Diffusion / ComfyUI: warped hands/fingers (extra or missing digits), distorted text, background inconsistencies
- Adobe Firefly: overly smooth skin, edge halos around replaced objects, mismatched depth of field
- Grok / Gemini image gen: watermarks, stylized proportions, unrealistic eye reflections
- Bing Image Creator / Leonardo AI: plastic-looking skin, incorrect shadows, floating objects
- Deepfake tools (DeepFaceLab, FaceSwap, Reface): facial boundary blur, skin tone mismatch at jaw/hairline, unnatural blinking, wrong ear shape
- AI background replacement: mismatched lighting direction, wrong perspective, subject edge artifacts
- AI object removal/addition: missing cast shadows, texture discontinuities, reflection errors

Even if 80% looks real — if ANY region shows manipulation, flag it.

Respond ONLY with valid JSON (no markdown):
{"verdict":"AI Generated"|"AI Edited"|"Real"|"Uncertain","confidence":<0-100>,"reasons":["specific finding 1","specific finding 2","specific finding 3"]}

Be specific — mention which region looks suspicious (e.g. "hairline boundary shows typical deepfake blending artifact").`,

  certificate: `You are an expert document forgery analyst specializing in fake internship and course certificates. Be VERY STRICT.

KNOWN FAKE/SCAM INTERNSHIP CERTIFICATE ISSUERS — if you detect any of these company names, logos, or branding, immediately flag as Likely Fake:
- Cognifyx, CodSoft, CodeAlpha, Oasis Infobyte, Prodigy Infotech, Bharat Intern, InternPe, Internship Studio, YBI Foundation, Tech Mahindra (fake variants), SmartInternz (some), ExcelR, LetsGrowMore, iNeuron (unverified variants), Verzeo, Internz Learn, Pantech Solutions internships, AICTE-fake variants

These companies are known to issue certificates with no real work, no EPFO registration, no GST, no physical office — purely for resume padding.

Also check for general forgery signs:
- Generic Canva/template design with no unique branding
- No company registration number, CIN, or GST number mentioned
- Vague role descriptions ("worked on projects")
- No supervisor name or verifiable contact
- Low-resolution or pixelated logo/seal
- Font inconsistencies or misaligned text
- No LinkedIn company page match
- Suspiciously short internship durations (1–4 weeks) with grand titles
- Dates that don't match realistic timelines
- Digital signatures that look like image overlays

Respond ONLY with valid JSON (no markdown):
{"verdict":"Likely Fake"|"Likely Real"|"Uncertain","confidence":<0-100>,"reasons":["specific finding 1","specific finding 2","specific finding 3"]}`,

  video_frame: `You are an expert deepfake and AI video detection analyst. Analyze this video frame for AI generation or manipulation signs from ALL major tools.

Check for signs from specific tools:
- DeepFaceLab / FaceSwap: facial boundary blur at hairline/jaw, skin tone mismatch, unnatural eye movement artifacts
- Reface / ZAO apps: compressed face texture, halo around face, background-face lighting mismatch
- Runway Gen-2 / Sora / Pika: dreamlike motion blur artifacts, flickering textures, temporal inconsistencies visible in single frames
- HeyGen / D-ID (AI avatar videos): unnaturally stiff lip sync artifacts, too-perfect frontal face angle, plastic skin
- Stable Video Diffusion: warped edges, morphing background, impossible fluid motion
- Face reenactment tools: eye gaze direction mismatch, asymmetric blinking, mouth interior artifacts

Look for:
- Facial boundary artifacts at hairline, jaw, neck
- Skin texture that is too smooth or plastic-like
- Eye reflections that don't match the environment
- Teeth rendering issues (too white, wrong shape)
- Hair that looks painted or lacks individual strands
- Background inconsistencies near face edges
- Lighting direction on face vs background mismatch
- Unnatural symmetry of facial features

Respond ONLY with valid JSON (no markdown):
{"verdict":"Deepfake/AI"|"Real"|"Uncertain","confidence":<0-100>,"reasons":["specific finding 1","specific finding 2","specific finding 3"]}`,

  offer: `You are an expert HR fraud analyst specializing in fake job offer letters. Be VERY STRICT and SKEPTICAL.

KNOWN FAKE / SCAM COMPANIES that issue fraudulent offer letters — flag immediately if detected:
- Cognifyx, CodeAlpha, CodSoft, Oasis Infobyte, Prodigy Infotech, Bharat Intern, InternPe, Internship Studio, YBI Foundation, LetsGrowMore, Verzeo, Internz Learn, ExcelR (some variants), iNeuron (unverified), Pantech e Learning, AICTE-fake variants, any company with "Infotech", "Infosys fake variants", "TCS clone names"
- Any company offering very high stipends (₹50,000+/month) for freshers with no interview
- Companies with Gmail/Yahoo email addresses instead of official domain emails
- Offers that arrived unsolicited via WhatsApp or Telegram

Also check general forgery signs:
- No company CIN (Corporate Identification Number) or GST number
- No physical office address or only a PO Box
- HR email is Gmail/Yahoo/Hotmail instead of company domain
- Offer sent via WhatsApp, Telegram, or personal email
- Vague job description with buzzwords but no actual responsibilities
- Unusually high salary for the role and experience level
- No mention of probation period, notice period, or benefits
- Digital signature looks like a pasted image
- Logo is low-resolution or slightly different from the real company
- Grammar/spelling errors in a professional document
- No employee ID or reference number
- Joining date is unrealistically soon (within 2–3 days)
- CTC breakdown looks made up or doesn't add up

Respond ONLY with valid JSON (no markdown):
{"verdict":"Likely Fake"|"Authentic"|"Suspicious","confidence":<0-100>,"reasons":["specific finding 1","specific finding 2","specific finding 3"]}`,
}

async function toBase64(file) {
  return new Promise((res, rej) => {
    const reader = new FileReader()
    reader.onload = () => res(reader.result.split(',')[1])
    reader.onerror = () => rej(new Error('File read failed'))
    reader.readAsDataURL(file)
  })
}

// Load pdfjs from CDN (no npm install needed)
function loadPdfjsFromCDN() {
  return new Promise((res, rej) => {
    if (window.pdfjsLib) return res(window.pdfjsLib)
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'
    script.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
      res(window.pdfjsLib)
    }
    script.onerror = () => rej(new Error('Failed to load PDF library'))
    document.head.appendChild(script)
  })
}

// Convert first PDF page → base64 JPEG
async function pdfToImageBase64(file) {
  const pdfjsLib = await loadPdfjsFromCDN()
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  const page = await pdf.getPage(1)
  const viewport = page.getViewport({ scale: 2.0 })
  const canvas = document.createElement('canvas')
  canvas.width = viewport.width
  canvas.height = viewport.height
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
  return canvas.toDataURL('image/jpeg', 0.85).split(',')[1]
}

function extractVideoFrame(videoEl, time) {
  return new Promise((res, rej) => {
    const canvas = document.createElement('canvas')
    canvas.width = videoEl.videoWidth
    canvas.height = videoEl.videoHeight
    videoEl.currentTime = time
    videoEl.onseeked = () => {
      canvas.getContext('2d').drawImage(videoEl, 0, 0)
      res(canvas.toDataURL('image/jpeg', 0.8).split(',')[1])
    }
    videoEl.onerror = () => rej(new Error('Video frame extraction failed'))
  })
}

async function extractFrames(file) {
  return new Promise((res, rej) => {
    const video = document.createElement('video')
    video.src = URL.createObjectURL(file)
    video.muted = true
    video.onloadedmetadata = async () => {
      try {
        const times = [video.duration * 0.1, video.duration * 0.5, video.duration * 0.85]
        const frames = []
        for (const t of times) frames.push(await extractVideoFrame(video, t))
        URL.revokeObjectURL(video.src)
        res(frames)
      } catch (e) { rej(e) }
    }
    video.onerror = () => rej(new Error('Cannot load video'))
  })
}

async function callGroq(base64, prompt, mimeType = 'image/jpeg') {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY
  if (!apiKey) throw new Error('Missing VITE_GROQ_API_KEY in .env file')

  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 512,
      messages: [{
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: `data:${mimeType};base64,${base64}` } },
          { type: 'text', text: prompt }
        ]
      }]
    })
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `Groq API error ${res.status}`)
  }

  const data = await res.json()
  const text = data.choices?.[0]?.message?.content || ''
  const clean = text.replace(/```json|```/g, '').trim()
  try {
    return JSON.parse(clean)
  } catch {
    throw new Error('Could not parse AI response. Try again.')
  }
}

export async function analyzeMedia(file, mode) {
  if (mode === 'video') {
    const frames = await extractFrames(file)
    const results = await Promise.all(frames.map(f => callGroq(f, PROMPTS.video_frame)))
    results.sort((a, b) => b.confidence - a.confidence)
    const allReasons = [...new Set(results.flatMap(r => r.reasons))]
    return {
      verdict: results[0].verdict,
      confidence: Math.round(results.reduce((s, r) => s + r.confidence, 0) / results.length),
      reasons: allReasons.slice(0, 5),
    }
  }
  // PDF: render first page to image, then send to Groq
  if (file.type === 'application/pdf') {
    const base64 = await pdfToImageBase64(file)
    return callGroq(base64, PROMPTS[mode], 'image/jpeg')
  }

  // Normalize mimeType — some browsers return image/jpg instead of image/jpeg
  const rawType = file.type || 'image/jpeg'
  const mimeType = rawType === 'image/jpg' ? 'image/jpeg' : rawType

  const base64 = await toBase64(file)
  return callGroq(base64, PROMPTS[mode], mimeType)
}