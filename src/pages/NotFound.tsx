import { Link } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'

export default function NotFound() {
  useTitle('Page not found', 'This page does not exist.')
  return (
    <div className="py-24 text-center">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-sage">Check the address, or head back to the start.</p>
      <Link to="/" className="btn btn-solid mt-8">Go to home</Link>
    </div>
  )
}
