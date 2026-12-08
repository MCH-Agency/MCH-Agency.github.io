import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="flex max-w-md flex-col items-center">
        <p className="text-7xl font-extrabold tracking-tight tabular-nums">404</p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Cette page n’existe pas.</h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">Le lien est peut-être ancien ou mal recopié.</p>
        <Link
          to="/"
          className="mt-8 inline-flex h-11 items-center border border-input bg-input/30 px-5 text-sm font-medium transition-colors outline-none hover:bg-input/50 focus-visible:ring-3 focus-visible:ring-ring"
        >
          Retour à l’accueil
        </Link>
      </div>
    </main>
  )
}
