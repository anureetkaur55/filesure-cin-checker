import { DISCLAIMER } from '../constants/segmentHelp.js'

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl space-y-1 px-4 py-6 text-xs text-slate-500 sm:px-6">
        <p>{DISCLAIMER}</p>
        <p>Take-home assignment prototype by Anureet Kaur. Not an official FileSure product.</p>
      </div>
    </footer>
  )
}
