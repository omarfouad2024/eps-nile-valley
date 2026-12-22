'use client'

import { useState } from 'react'
import { Brand } from '@/components/shared/brand'
import { navItems } from '@/lib/eps-constants'
import { type Role } from '@/lib/eps-roles'
import { DriverAssignment } from '@/features/driver/driver-assignment'
import { Overview } from './overview'
import {
  Activity,
  Ambulance,
  Bell,
  ChevronDown,
  ChevronRight,
  Clock3,
  Menu,
  MoreHorizontal,
  Plus,
  Settings2,
  Users,
  X,
} from 'lucide-react'

export function Dashboard({ role, onSignOut }: { role: Role; onSignOut: () => void }) {
  const [active, setActive] = useState('Dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notifications, setNotifications] = useState(false)
  const isDriver = role === 'Ambulance Driver'
  const canCreateRequest = role === 'Dispatcher' || role === 'Hospital Administrator'
  const filteredItems = isDriver
    ? [{ label: 'Current Assignment', icon: Ambulance, group: 'Driver' }, { label: 'Trip History', icon: Clock3, group: 'Driver' }, { label: 'Profile', icon: Users, group: 'Driver' }]
    : navItems.filter((item) => {
        if (item.label === 'Users & Settings' && role !== 'Hospital Administrator') return false
        if (['Analytics', 'Traffic Simulation'].includes(item.label) && role === 'Dispatcher') return false
        return true
      })
  const title = active === 'Dashboard' ? 'Good morning, Omar' : active
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {mobileOpen && <button className="sidebar-scrim lg:hidden" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`eps-sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="flex h-[76px] items-center justify-between border-b border-sidebar-border px-5"><Brand /><button className="md:hidden" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={19} /></button></div>
        <div className="mx-4 mt-5 rounded-lg border border-sidebar-border bg-sidebar-accent/70 px-3 py-2.5"><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-sidebar-foreground/50">Hospital workspace</p><div className="mt-1.5 flex items-center justify-between"><span className="text-xs font-semibold text-sidebar-foreground">Nile Valley Medical</span><ChevronDown size={14} className="text-sidebar-foreground/60" /></div></div>
        <nav className="mt-7 flex-1 px-3" aria-label="Main navigation">
          {['Workspace', 'Insights', 'Administration', 'Driver'].map((group) => {
            const items = filteredItems.filter((item) => item.group === group)
            if (!items.length) return null
            return <div key={group} className="mb-6"><p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[.14em] text-sidebar-foreground/45">{group}</p><div className="flex flex-col gap-1">{items.map((item) => { const Icon = item.icon; const selected = active === item.label; return <button key={item.label} onClick={() => { setActive(item.label); setMobileOpen(false) }} className={`nav-item ${selected ? 'nav-item-active' : ''}`}><Icon size={17} strokeWidth={1.8} /><span>{item.label}</span>{'count' in item && item.count && <span className="ml-auto rounded-md bg-sidebar-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-sidebar-primary">{item.count}</span>}</button> })}</div></div>
          })}
        </nav>
        <div className="mx-4 mb-4 rounded-xl bg-sidebar-accent p-3.5"><div className="flex items-center gap-2"><span className="flex size-7 items-center justify-center rounded-lg bg-sidebar-primary/10 text-sidebar-primary"><Activity size={15} /></span><span className="text-xs font-semibold text-sidebar-foreground">System status</span><span className="ml-auto flex items-center gap-1 text-[10px] font-semibold text-sidebar-foreground/70"><span className="size-1.5 rounded-full bg-teal-500" /> Operational</span></div><p className="mt-2 text-[10px] leading-4 text-sidebar-foreground/55">Demo environment · location data simulated</p></div>
        <button className="mx-3 mb-4 flex items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-sidebar-accent" onClick={onSignOut}><div className="flex size-8 items-center justify-center rounded-full bg-sidebar-primary/10 text-xs font-semibold text-sidebar-primary">OA</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-sidebar-foreground">Omar Adel</p><p className="truncate text-[10px] text-sidebar-foreground/55">{role}</p></div><MoreHorizontal size={16} className="text-sidebar-foreground/55" /></button>
      </aside>
      <main className="min-w-0 flex-1">
        <header className="eps-topbar"><button className="mr-3 rounded-lg p-2 hover:bg-muted md:hidden" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={19} /></button><div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex"><span>Operations</span><ChevronRight size={13} /><span className="font-medium text-foreground">{active}</span></div><div className="ml-auto flex items-center gap-3"><span className="hidden items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground md:flex"><span className="size-1.5 rounded-full bg-teal-500" /> DEMO ENVIRONMENT</span><button className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Notifications" onClick={() => setNotifications(!notifications)}><Bell size={18} /><span className="absolute right-1.5 top-1.5 size-2 rounded-full border-2 border-background bg-primary" /></button><div className="hidden h-7 w-px bg-border sm:block" /><button className="flex items-center gap-2" onClick={onSignOut}><span className="flex size-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-primary">OA</span><span className="hidden text-left sm:block"><span className="block text-xs font-semibold">Omar Adel</span><span className="block text-[10px] text-muted-foreground">{role}</span></span><ChevronDown size={14} className="hidden text-muted-foreground sm:block" /></button></div></header>
        {notifications && <div className="notification-popover"><div className="flex items-center justify-between"><strong className="text-sm">Notifications</strong><button onClick={() => setNotifications(false)} aria-label="Close notifications"><X size={15} /></button></div><p className="mt-3 text-xs text-muted-foreground">You&apos;re all caught up. New dispatch updates will appear here.</p></div>}
        <div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 sm:py-9 xl:px-10">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground"><span>Tuesday, 18 February 2025</span><span>·</span><span className="flex items-center gap-1"><Clock3 size={12} />10:48 AM EET</span></div><h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{isDriver ? 'Your shift at a glance' : title}</h1><p className="mt-1.5 text-sm text-muted-foreground">{isDriver ? 'Your assigned vehicle and current shift information.' : 'Here is your operational overview for today.'}</p></div>{isDriver ? <button className="eps-primary-button sm:w-auto" onClick={() => setActive('Current Assignment')}><Plus size={16} />View assignment</button> : canCreateRequest ? <button className="eps-primary-button sm:w-auto" onClick={() => setActive('Emergency Requests')}><Plus size={16} />Create emergency request</button> : null}</div>
          {active !== 'Dashboard' && active !== 'Current Assignment' ? <div className="rounded-2xl border border-border bg-card p-8"><div className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary"><Settings2 size={20} /></div><h2 className="mt-4 text-lg font-semibold">{active} is ready for Stage 2</h2><p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">The application shell and role-based navigation are in place. This section will be built in the next implementation stage.</p><button className="mt-5 text-sm font-semibold text-primary" onClick={() => setActive('Dashboard')}>Return to dashboard</button></div> : isDriver ? <DriverAssignment /> : <Overview />}
          <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-4 text-[10px] text-muted-foreground sm:flex-row"><span>EPS Operations Platform · Prototype v0.1</span><span>Simulated operational data · Not for emergency use</span></footer>
        </div>
      </main>
    </div>
  )
}
