import React, { useState } from 'react'

type Mode = 'text' | 'image' | 'video'
type Output = { type: string; content: string; url?: string; canDownload: boolean }

export default function App() {
  const [prompt, setPrompt] = useState('')
  const [mode, setMode] = useState<Mode>('image')
  const [duration, setDuration] = useState(6)
  const [output, setOutput] = useState<Output | null>(null)
  const [loading, setLoading] = useState(false)
  const [paid, setPaid] = useState(false)
  const [refundNote, setRefundNote] = useState('')

  const generate = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    const isLong = mode === 'video' && duration > 10
    if (isLong && !paid) {
      setOutput({ type: 'paywall', content: `Video >10s requires payment. Fee: $${(duration * 0.5).toFixed(2)}`, canDownload: false })
      setLoading(false)
      return
    }
    setOutput({
      type: mode,
      content: `Generated ${mode}: "${prompt}"\nDuration: ${duration}s\nSerana/Danny weighted agents + echoic/iconic memory applied.`,
      url: mode === 'image' ? 'https://via.placeholder.com/512x512/1a1a2e/fff?text=Generated' : mode === 'video' ? 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4' : undefined,
      canDownload: true
    })
    setLoading(false)
  }

  const pay = () => { setPaid(true); generate() }

  const requestRefund = () => {
    alert(`Refund request + video sent to admin. Note: ${refundNote}`)
    setOutput(null)
  }

  const download = () => {
    if (!output?.canDownload) return
    alert('Download started. Post-download refunds limited.')
  }

  return (
    <div className="main">
      <div className="panel">
        <h3>Serana</h3>
        <p>Left: Serana agent. Echoic memory.</p>
        <select value={mode} onChange={e => setMode(e.target.value as Mode)}>
          <option value="text">Text</option>
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select>
      </div>
      <div className="panel">
        <h2>Multimodal Generator</h2>
        <textarea rows={4} value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Prompt for text/image/video..." />
        {mode === 'video' && (
          <div>
            <label>Duration (1-30s): {duration}s</label>
            <input type="range" min={1} max={30} value={duration} onChange={e => setDuration(+e.target.value)} />
          </div>
        )}
        <button onClick={generate} disabled={loading}>{loading ? 'Generating...' : 'Generate'}</button>
        {output?.type === 'paywall' && (
          <div className="paywall">
            <p>{output.content}</p>
            <button onClick={pay}>Pay & Generate</button>
          </div>
        )}
        {output && output.type !== 'paywall' && (
          <div className="output">
            <pre>{output.content}</pre>
            {output.url && mode === 'image' && <img src={output.url} alt="out" style={{maxWidth:'100%'}} />}
            {output.url && mode === 'video' && <video src={output.url} controls style={{maxWidth:'100%'}} />}
            <div style={{marginTop:'1rem', display:'flex', gap:'0.5rem', flexWrap:'wrap'}}>
              <button onClick={download} disabled={!output.canDownload}>Download</button>
              <input value={refundNote} onChange={e => setRefundNote(e.target.value)} placeholder="Issue for refund" />
              <button onClick={requestRefund} style={{background:'#dc2626'}}>Not Satisfied</button>
            </div>
          </div>
        )}
      </div>
      <div className="panel">
        <h3>Danny</h3>
        <p>Right: Danny agent. Iconic + waveform.</p>
        <p>Full: text/image/video in/out, interpolation, precise tools.</p>
      </div>
    </div>
  )
}
