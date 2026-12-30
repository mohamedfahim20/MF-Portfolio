import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-leaf/25">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 pb-24 text-sm text-sage sm:flex-row sm:justify-between sm:pb-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <Link to="/contact" className="hover:text-mint">Get in touch</Link>
      </div>
    </footer>
  )
}
