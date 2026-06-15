import { Link } from 'react-router-dom'
import { Drip } from '../components/ui'

export default function NotFound() {
  return (
    <>
    <div className="container-prose flex flex-col items-center py-24 text-center">
      <img src="/logo.png" alt="" className="h-32 w-32 object-contain opacity-80" />
      <p className="mt-6 font-display text-6xl font-bold text-grape">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink">Diese Seite ist weg wie Kuchen</h1>
      <p className="mt-3 max-w-md text-ink/65">
        Die gesuchte Seite gibt es nicht (mehr). Vielleicht findest du, was du suchst, über die
        Startseite.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Zur Startseite
      </Link>
    </div>
    <Drip top="text-cream" bottom="bg-ink" />
    </>
  )
}
