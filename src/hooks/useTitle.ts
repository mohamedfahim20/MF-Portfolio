import { useEffect } from 'react'

export function useTitle(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | Mohamed Fahim M`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
