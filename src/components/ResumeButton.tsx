import { useState } from 'react'
import { Download } from 'lucide-react'
import { profile } from '../data/profile'

export default function ResumeButton() {
  const [msg, setMsg] = useState('')

  async function download() {
    setMsg('')
    try {
      const res = await fetch(profile.resume, { method: 'HEAD' })
      // A missing file may be answered with index.html, so check the type too.
      if (!res.ok || !res.headers.get('content-type')?.includes('pdf')) throw new Error()
      const a = document.createElement('a')
      a.href = profile.resume
      a.download = 'Mohamed-Fahim-Resume.pdf'
      a.click()
    } catch {
      setMsg('The resume has not been uploaded yet.')
    }
  }

  return (
    <span className="inline-flex flex-col items-start gap-2">
      <button type="button" onClick={download} className="btn btn-line">
        <Download className="size-4" /> Download Resume
      </button>
      <span role="status" className="text-xs text-sage">{msg}</span>
    </span>
  )
}
