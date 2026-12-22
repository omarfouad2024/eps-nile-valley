import { Siren } from 'lucide-react'

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Siren size={20} strokeWidth={2.3} />
      </div>
      {!compact && <div className="leading-tight"><p className="font-semibold tracking-tight text-foreground">EPS</p><p className="mt-1 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">Emergency Priority System</p></div>}
    </div>
  )
}
