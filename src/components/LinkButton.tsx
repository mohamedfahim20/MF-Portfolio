import type { ReactNode } from 'react'
import { useState } from 'react'

/** External link that says plainly when the URL has not been added yet. */
export default function LinkButton({ href, children, what }: { href: string; children: ReactNode; what: string }) {
  const [told, setTold] = useState(false)
  if (href) {
    return <a className="btn btn-line" href={href} target="_blank" rel="noreferrer">{children}</a>
  }
  return (
    <button type="button" className="btn btn-off" onClick={() => setTold(true)}>
      {children}
      <span role="status">{told ? `: ${what} not added yet` : ''}</span>
    </button>
  )
}
