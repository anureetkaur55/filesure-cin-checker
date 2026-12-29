import { ShieldCheck } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-navy text-white"><ShieldCheck aria-hidden className="size-4.5" /></span>
          <span className="text-lg font-semibold tracking-tight text-navy">FileSure</span>
          <span className="border-l border-slate-200 pl-2.5 text-sm text-slate-500">CIN Checker</span>
        </a>
        <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">Bulk Validation</span>
      </nav>
    </header>
  )
}
