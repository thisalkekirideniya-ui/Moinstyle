import Button from '../components/Button.jsx'
import usePageTitle from '../components/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="gutter flex h-svh flex-col items-start justify-center bg-ink text-paper">
      <p className="eyebrow mb-6 text-paper/60">404</p>
      <h1 className="display display-2xl mb-8">This page has left the chair.</h1>
      <Button to="/" tone="dark">Back to home</Button>
    </section>
  )
}
