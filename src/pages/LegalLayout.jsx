import { Link } from 'react-router-dom'
import { ArrowLeft, Trees } from 'lucide-react'

export default function LegalLayout({ title, updated, children }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 sm:px-10 py-6 max-w-3xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
            <Trees className="h-5 w-5 text-white" strokeWidth={2} />
          </span>
          <span className="font-display font-semibold text-lg text-ink">CityScape</span>
        </Link>
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-primary transition">
          <ArrowLeft className="h-4 w-4" /> Back to site
        </Link>
      </header>
      <main className="px-6 sm:px-10 pb-24 pt-10 max-w-3xl mx-auto">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Legal</span>
        <h1 className="font-display font-semibold text-4xl sm:text-5xl text-ink mt-4 tracking-tight">{title}</h1>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted mt-4">Last updated · {updated}</p>
        <div className="mt-10 space-y-6 text-muted leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink [&_h2]:mt-10">
          {children}
        </div>
      </main>
    </div>
  )
}
