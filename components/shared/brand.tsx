import { Siren } from 'lucide-react'

export function Brand({ compact = false, inverted = false }: { compact?: boolean; inverted?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex size-10 items-center justify-center rounded-xl shadow-sm ${
          inverted ? 'bg-white/15 text-white ring-1 ring-white/25' : 'bg-primary text-primary-foreground'
        }`}
      >
        <Siren size={20} strokeWidth={2.3} />
      </div>
      {!compact && (
        <div className="leading-tight">
          <p className={`font-semibold tracking-tight ${inverted ? 'text-white' : 'text-foreground'}`}>EPS</p>
          <p
            className={`mt-1 text-[10px] font-medium uppercase tracking-[.16em] ${
              inverted ? 'text-white/75' : 'text-muted-foreground'
            }`}
          >
            Emergency Priority System
          </p>
        </div>
      )}
    </div>
  )
}
