import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.button type="button" aria-label="Back to top" className="fixed bottom-5 right-5 z-30 rounded-full bg-mint p-3 text-forest shadow-lg"
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/** A soft ring that trails the pointer. Mouse devices only. */
export function CursorRing() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 400, damping: 32 })
  const sy = useSpring(y, { stiffness: 400, damping: 32 })
  const [on, setOn] = useState(false)
  const [big, setBig] = useState(false)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = (e: PointerEvent) => {
      setOn(true)
      x.set(e.clientX)
      y.set(e.clientY)
      setBig(!!(e.target as Element).closest?.('a, button'))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!on) return null
  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-50" style={{ x: sx, y: sy }}>
      <div className={`-translate-x-1/2 -translate-y-1/2 rounded-full border border-mint/70 transition-all duration-200 ${big ? 'size-12 bg-mint/10' : 'size-7'}`} />
    </motion.div>
  )
}

export function Loader() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 950)
    return () => clearTimeout(t)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-forest" exit={{ opacity: 0 }} role="status" aria-label="Loading">
          <span className="text-2xl font-semibold tracking-wide">FAHIM<span className="text-mint">.DEV</span></span>
          <span className="block h-px w-40 bg-leaf/25"><span className="loader-line block h-full bg-mint" /></span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
