'use client'

import { useRef, type KeyboardEvent } from 'react'
import { Ambulance, BarChart3, Radio, ShieldCheck, type LucideIcon } from 'lucide-react'
import { roles, type Role } from '@/lib/eps-roles'

const ROLE_META: Record<Role, { description: string; icon: LucideIcon }> = {
  Dispatcher: {
    description: 'Coordinates requests and assigns ambulances.',
    icon: Radio,
  },
  'Operations Manager': {
    description: 'Monitors fleet performance and reports.',
    icon: BarChart3,
  },
  'Hospital Administrator': {
    description: 'Manages users, fleet, and system settings.',
    icon: ShieldCheck,
  },
  'Ambulance Driver': {
    description: 'Receives assignments and updates trip status.',
    icon: Ambulance,
  },
}

export function RoleRadioGroup({
  value,
  onChange,
  ariaLabelledBy = 'role-group-label',
}: {
  value: Role | null
  onChange: (r: Role) => void
  ariaLabelledBy?: string
}) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % roles.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + roles.length) % roles.length
    }

    if (nextIndex === null) return

    event.preventDefault()
    const nextRole = roles[nextIndex]
    if (!nextRole) return
    onChange(nextRole)
    buttonRefs.current[nextIndex]?.focus()
  }

  return (
    <div role="radiogroup" aria-labelledby={ariaLabelledBy} className="grid gap-2">
      {roles.map((r, index) => {
        const selected = value === r
        const isTabStop = value === null ? index === 0 : selected
        const { description, icon: Icon } = ROLE_META[r]
        return (
          <button
            key={r}
            ref={(el) => {
              buttonRefs.current[index] = el
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={isTabStop ? 0 : -1}
            onClick={() => onChange(r)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            className={`flex min-h-[44px] w-full items-start gap-3 rounded-lg p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
              selected ? 'border-2 border-primary bg-accent' : 'border border-border bg-card hover:bg-muted/50'
            }`}
          >
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-background text-primary">
              <Icon size={17} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-foreground">{r}</span>
              <span className="mt-0.5 block text-xs leading-4 text-muted-foreground">{description}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
