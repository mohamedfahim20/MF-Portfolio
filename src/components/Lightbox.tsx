import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

export default function Lightbox({
  src,
  alt,
  file,
  fullScreen = false,
  onClose,
}: {
  src: string | null
  alt: string
  file: string
  fullScreen?: boolean
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  return createPortal(
    <dialog ref={ref} className={`lightbox ${fullScreen ? 'lightbox-fullscreen' : ''}`} aria-label={alt} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="flex flex-col gap-3">
        <button type="button" onClick={onClose} className="btn btn-line self-end bg-forest" autoFocus>
          <X className="size-4" /> Close
        </button>
        {src ? (
          <img src={src} alt={alt} className={`mx-auto max-w-full rounded-2xl object-contain ${fullScreen ? 'max-h-[86dvh]' : 'max-h-[72dvh]'}`} />
        ) : (
          <div className="glass px-6 py-20 text-center text-sage">
            No image yet. Add <span className="break-all text-white">{file}</span> to public/images.
          </div>
        )}
        <p className="text-center text-sm text-sage">{alt}</p>
      </div>
    </dialog>,
    document.body,
  )
}
