export default function EmptyState({ icon: Icon, title, children }) {
  return (
    <div className="card border-dashed px-6 py-10 text-center">
      <Icon aria-hidden className="mx-auto size-6 text-slate-400" />
      <p className="mt-2 font-medium text-navy">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{children}</p>
    </div>
  )
}
