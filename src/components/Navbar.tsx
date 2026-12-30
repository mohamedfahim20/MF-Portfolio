import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  ['/', 'Home'], ['/about', 'About'], ['/skills', 'Skills'], ['/projects', 'Projects'],
  ['/experience', 'Experience'], ['/achievements', 'Achievements'], ['/contact', 'Contact'],
] as const

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-leaf/25 bg-forest/85 backdrop-blur-lg">
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <Link to="/" className="text-lg font-semibold tracking-wide">FAHIM<span className="text-mint">.DEV</span></Link>

        <ul className="hidden gap-1 lg:flex">
          {links.map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} className={({ isActive }) =>
                `relative block rounded-full px-3.5 py-2 text-sm transition-colors ${isActive ? 'text-mint' : 'text-sage hover:text-white'}`}>
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="active" className="absolute inset-0 rounded-full border border-leaf/60 bg-moss" />}
                    <span className="relative">{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <button type="button" className="rounded-xl border border-leaf/40 p-2.5 lg:hidden"
          onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-leaf/20 px-5 lg:hidden"
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            {links.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) =>
                  `block border-b border-leaf/15 py-3.5 ${isActive ? 'text-mint' : 'text-sage'}`}>{label}</NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <motion.div className="absolute inset-x-0 -bottom-px h-px origin-left bg-mint" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
