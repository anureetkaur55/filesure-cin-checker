import { CircleAlert, ListChecks, Loader2 } from 'lucide-react'
import EmptyState from '../components/EmptyState.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../components/Hero.jsx'
import InputPanel from '../components/InputPanel.jsx'
import Navbar from '../components/Navbar.jsx'
import Results from '../components/Results.jsx'
import { useIdentifierValidation } from '../hooks/useIdentifierValidation.js'

export default function Home() {
  const { results, summary, isStale, failure, ...input } = useIdentifierValidation()

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 sm:px-6">
        <div><Hero /><InputPanel {...input} /></div>
        {failure && (
          <p role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-800">
            <CircleAlert aria-hidden className="size-4" /> {failure}
          </p>
        )}
        {results && <Results results={results} summary={summary} isStale={isStale} />}
        {!results && !failure && (input.isProcessing
          ? <EmptyState icon={Loader2} title="Validating">Checking each line.</EmptyState>
          : <EmptyState icon={ListChecks} title="No results yet">Paste identifiers above, or load the sample data.</EmptyState>)}
      </main>
      <Footer />
    </div>
  )
}
