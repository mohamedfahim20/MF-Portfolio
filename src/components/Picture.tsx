import { useState } from 'react'
import { ImagePlus, Maximize2 } from 'lucide-react'
import Lightbox from './Lightbox'

interface Props {
  src: string
  alt: string
  className?: string
  /** Open a larger preview on click. */
  zoom?: boolean
  eager?: boolean
  fit?: 'cover' | 'contain'
  intrinsicSize?: boolean
  zoomLabel?: string
  fullScreen?: boolean
}

/** Shows the image, or a labelled placeholder until the file exists. */
export default function Picture({
  src,
  alt,
  className = '',
  zoom = false,
  eager = false,
  fit = 'cover',
  intrinsicSize = false,
  zoomLabel,
  fullScreen = false,
}: Props) {
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)
  const file = src.split('/').pop()

  const body = failed ? (
    <span className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-moss to-pine p-4 text-center">
      <ImagePlus className="size-8 text-mint" aria-hidden="true" />
      <span className="text-sm text-sage">
        Add <span className="break-all font-medium text-white">{file}</span>
        <br />to public/images
      </span>
    </span>
  ) : (
    <img
      src={src} alt={alt} decoding="async" loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={fit === 'contain' && intrinsicSize
        ? 'block max-h-[80dvh] max-w-full object-contain object-center'
        : `h-full w-full object-${fit} object-center ${fit === 'cover' ? 'transition-transform duration-500 group-hover:scale-[1.04]' : ''}`}
    />
  )

  if (!zoom) {
    return (
      <span className={`group overflow-hidden ${intrinsicSize ? 'flex items-center justify-center' : 'block'} ${className}`}>
        {body}
      </span>
    )
  }

  return (
    <>
      <button
        type="button" onClick={() => setOpen(true)}
        className={`group relative w-full cursor-zoom-in overflow-hidden ${intrinsicSize ? 'flex items-center justify-center' : 'block'} ${className}`}
        aria-label={zoomLabel ?? `Enlarge: ${alt}`}
      >
        {body}
        {zoomLabel ? (
          <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-leaf/60 bg-forest/90 px-4 py-2 text-sm font-medium text-mint shadow-lg transition-colors group-hover:bg-moss">
            <Maximize2 className="size-4" aria-hidden="true" />
            {zoomLabel}
          </span>
        ) : (
          <span className="absolute right-3 top-3 rounded-full bg-forest/80 p-2 text-mint">
            <Maximize2 className="size-4" aria-hidden="true" />
          </span>
        )}
      </button>
      {open && <Lightbox src={failed ? null : src} alt={alt} file={file ?? ''} fullScreen={fullScreen} onClose={() => setOpen(false)} />}
    </>
  )
}
