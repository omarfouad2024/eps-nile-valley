'use client'

import { useState } from 'react'
import demoData from '@/data/eps-demo.json'
import {
  Activity,
  Ambulance,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  LayoutDashboard,
  MapPin,
  Menu,
  MoreHorizontal,
  Navigation,
  Plus,
  Settings2,
  ShieldCheck,
  Siren,
  Users,
  X,
} from 'lucide-react'

type Role = 'Dispatcher' | 'Operations Manager' | 'Hospital Administrator' | 'Ambulance Driver'

const roles: Role[] = ['Dispatcher', 'Operations Manager', 'Hospital Administrator', 'Ambulance Driver']
const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, group: 'Workspace' },
  { label: 'Emergency Requests', icon: Siren, group: 'Workspace', count: '03' },
  { label: 'Fleet Management', icon: Ambulance, group: 'Workspace' },
  { label: 'Live Map', icon: MapPin, group: 'Workspace' },
  { label: 'Trips', icon: Activity, group: 'Workspace' },
  { label: 'Analytics', icon: Clock3, group: 'Insights' },
  { label: 'Traffic Simulation', icon: Navigation, group: 'Insights' },
  { label: 'Users & Settings', icon: Settings2, group: 'Administration' },
]

const requests = demoData.requests.map((request) => ({
  id: request.id,
  area: request.pickup,
  destination: request.destination,
  priority: request.priority,
  status: request.status,
  unit: request.ambulanceId ?? '—',
  time: request.createdAt,
  color: request.priority === 'Critical' ? 'critical' : request.priority === 'High' ? 'high' : 'standard',
}))

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Siren size={20} strokeWidth={2.3} />
      </div>
      {!compact && <div className="leading-tight"><p className="font-semibold tracking-tight text-foreground">EPS</p><p className="mt-1 text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">Emergency Priority System</p></div>}
    </div>
  )
}

function Login({ onEnter, role, setRole }: { onEnter: () => void; role: Role; setRole: (r: Role) => void }) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('dispatcher@eps-demo.com')
  const [password, setPassword] = useState('eps-demo-2025')
  const [error, setError] = useState('')
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
      setError('Enter a valid email and a password of at least 6 characters.')
      return
    }
    setError('')
    onEnter()
  }
  return (
    <main className="login-screen min-h-screen bg-background">
      <section className="login-visual relative hidden min-h-screen flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div className="relative z-10"><Brand /></div>
        <div className="login-art" aria-hidden="true">
          <div className="art-grid" />
          <div className="art-route route-one" /><div className="art-route route-two" />
          <div className="art-pulse pulse-one" /><div className="art-pulse pulse-two" />
          <div className="art-pin"><Ambulance size={23} /></div>
          <div className="art-label label-one"><span className="live-dot" /> Unit AMB-04 <span>EN ROUTE</span></div>
          <div className="art-label label-two"><MapPin size={13} /> Maadi District</div>
          <div className="art-distance"><span>ETA</span><strong>06 <small>min</small></strong></div>
        </div>
        <div className="relative z-10 max-w-lg">
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-primary-foreground/70"><span className="h-px w-8 bg-primary-foreground/50" /> Cairo emergency coordination</div>
          <h1 className="max-w-md text-balance text-4xl font-semibold leading-[1.13] tracking-tight xl:text-5xl">Every second, coordinated.</h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-primary-foreground/70">A clearer view of fleet readiness, emergency requests, and the decisions that move care forward.</p>
        </div>
        <div className="relative z-10 flex items-center justify-between text-xs text-primary-foreground/55"><span>EPS Operations Platform</span><span>Prototype · Fictional data</span></div>
      </section>
      <section className="flex min-h-screen flex-col px-6 py-7 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between lg:hidden"><Brand /><span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-muted-foreground">DEMO</span></div>
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12">
          <div className="mb-9 lg:hidden"><p className="text-3xl font-semibold tracking-tight text-foreground">Every second, coordinated.</p><p className="mt-3 text-sm leading-6 text-muted-foreground">Emergency operations, with clarity at every handoff.</p></div>
          <div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">Secure access</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Welcome back</h2><p className="mt-2 text-sm text-muted-foreground">Sign in to your hospital operations workspace.</p></div>
          <form onSubmit={submit} className="flex flex-col gap-5">
            <label className="flex flex-col gap-2 text-sm font-medium text-foreground">Work email<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="username" className="eps-input" aria-label="Work email" /></label>
            <label className="flex flex-col gap-2 text-sm font-medium text-foreground">Password<div className="relative"><input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} autoComplete="current-password" className="eps-input pr-16" aria-label="Password" /><button type="button" className="input-action" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <div className="flex items-center justify-between text-sm"><label className="flex cursor-pointer items-center gap-2 text-muted-foreground"><input type="checkbox" defaultChecked className="size-4 accent-primary" />Remember me</label><button type="button" className="font-medium text-primary hover:underline">Forgot password?</button></div>
            <button type="submit" className="eps-primary-button mt-1">Sign in <ChevronRight size={16} /></button>
          </form>
          <div className="my-7 flex items-center gap-4"><div className="h-px flex-1 bg-border" /><span className="text-[11px] font-medium uppercase tracking-[.12em] text-muted-foreground">or explore the prototype</span><div className="h-px flex-1 bg-border" /></div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-start gap-3"><div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"><ShieldCheck size={17} /></div><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-foreground">Demo workspace</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Choose a role to preview its interface. No real account required.</p></div></div>
            <label className="mt-4 block text-xs font-medium text-muted-foreground" htmlFor="demo-role">Preview as</label>
            <div className="relative mt-2"><select id="demo-role" value={role} onChange={(e) => setRole(e.target.value as Role)} className="eps-input appearance-none pr-10">{roles.map((r) => <option key={r}>{r}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} /></div>
            <button type="button" onClick={onEnter} className="eps-secondary-button mt-3">Enter demo workspace <ArrowUpRight size={15} /></button>
          </div>
          <p className="mt-6 text-center text-[11px] leading-5 text-muted-foreground">By continuing, you agree to the hospital&apos;s access and privacy policies.<br />Prototype only · All operational data is fictional.</p>
        </div>
        <div className="flex items-center justify-between text-[11px] text-muted-foreground"><span>© 2025 EPS · Graduation project</span><button className="hover:text-foreground">Need help?</button></div>
      </section>
    </main>
  )
}

function Status({ children, tone }: { children: React.ReactNode; tone: string }) {
  return <span className={`status-pill ${tone}`}><span className="status-mark" />{children}</span>
}

function Dashboard({ role, onSignOut }: { role: Role; onSignOut: () => void }) {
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

function Overview() {
  const stats = [
    { label: 'Total ambulances', value: '12', detail: 'Across 3 facilities', icon: Ambulance, change: '+2 this month', up: true },
    { label: 'Available units', value: '07', detail: 'Ready for dispatch', icon: Check, change: '58% of fleet', up: true },
    { label: 'Active requests', value: '03', detail: '1 critical priority', icon: Siren, change: '2 awaiting units', up: false },
    { label: 'Completed today', value: '18', detail: 'Since 12:00 AM', icon: Activity, change: '+12% vs. average', up: true },
  ]
  return <>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat) => { const Icon = stat.icon; return <article key={stat.label} className="eps-stat-card"><div className="flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">{stat.label}</span><span className="flex size-8 items-center justify-center rounded-lg bg-accent text-primary"><Icon size={16} /></span></div><div className="mt-4 flex items-end justify-between"><div><p className="text-[30px] font-semibold leading-none tracking-tight">{stat.value}</p><p className="mt-2 text-[11px] text-muted-foreground">{stat.detail}</p></div><span className={`mb-1 flex items-center gap-1 text-[10px] font-medium ${stat.up ? 'text-primary' : 'text-muted-foreground'}`}>{stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{stat.change}</span></div></article> })}</div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,.9fr)]">
      <section className="overflow-hidden rounded-2xl border border-border bg-card"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6"><div><div className="flex items-center gap-2"><h2 className="text-sm font-semibold">Active emergency requests</h2><span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-primary">3 active</span></div><p className="mt-1 text-xs text-muted-foreground">Requests requiring operational attention</p></div><button className="rounded-lg border border-border px-3 py-2 text-xs font-medium hover:bg-muted">View all requests <span className="ml-1">→</span></button></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[670px] text-left"><thead><tr className="border-b border-border text-[10px] font-semibold uppercase tracking-[.1em] text-muted-foreground"><th className="px-5 py-3 sm:px-6">Request</th><th className="px-3 py-3">Pickup area</th><th className="px-3 py-3">Priority</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Unit</th><th className="px-4 py-3"></th></tr></thead><tbody>{requests.map((req) => <tr key={req.id} className="border-b border-border/70 last:border-0 hover:bg-muted/30"><td className="px-5 py-4 sm:px-6"><p className="text-xs font-semibold">{req.id}</p><p className="mt-1 text-[10px] text-muted-foreground">{req.time}</p></td><td className="px-3 py-4"><p className="text-xs font-medium">{req.area}</p><p className="mt-1 max-w-[160px] truncate text-[10px] text-muted-foreground">{req.destination}</p></td><td className="px-3 py-4"><Status tone={`tone-${req.color}`}>{req.priority}</Status></td><td className="px-3 py-4"><Status tone={req.status === 'En route' ? 'tone-route' : req.status === 'Assigned' ? 'tone-assigned' : 'tone-wait'}>{req.status}</Status></td><td className="px-3 py-4 text-xs font-medium">{req.unit}</td><td className="px-4 py-4 text-right"><button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted" aria-label={`Open ${req.id}`}><ChevronRight size={15} /></button></td></tr>)}</tbody></table></div>
        <div className="flex items-center justify-between border-t border-border px-5 py-3 text-[10px] text-muted-foreground sm:px-6"><span>Showing 3 of 3 active requests</span><span>Updated just now</span></div>
      </section>
      <section className="rounded-2xl border border-border bg-card"><div className="flex items-center justify-between px-5 py-4"><div><h2 className="text-sm font-semibold">Fleet readiness</h2><p className="mt-1 text-xs text-muted-foreground">Current vehicle availability</p></div><button aria-label="Fleet options" className="rounded-lg p-2 text-muted-foreground hover:bg-muted"><MoreHorizontal size={17} /></button></div><div className="px-5 pb-5"><div className="flex items-end justify-between"><div><span className="text-3xl font-semibold tracking-tight">58%</span><span className="ml-2 text-xs text-muted-foreground">available</span></div><span className="text-xs text-primary">7 of 12 units</span></div><div className="mt-4 flex h-2 overflow-hidden rounded-full bg-muted"><span className="w-[58%] bg-primary"/><span className="w-[25%] bg-blue-300"/><span className="w-[9%] bg-teal-500"/><span className="w-[8%] bg-muted-foreground/30"/></div><div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">{[{label:'Available',n:'7',tone:'dot-available'},{label:'Assigned',n:'3',tone:'dot-assigned'},{label:'En route',n:'1',tone:'dot-route'},{label:'Maintenance',n:'1',tone:'dot-maintenance'}].map(x=><div key={x.label} className="flex items-center justify-between"><span className="flex items-center gap-2 text-xs text-muted-foreground"><span className={`size-2 rounded-full ${x.tone}`} />{x.label}</span><span className="text-xs font-semibold">{x.n}</span></div>)}</div></div></section>
    </div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,.9fr)]">
      <section className="rounded-2xl border border-border bg-card"><div className="flex items-center justify-between px-5 py-4 sm:px-6"><div><h2 className="text-sm font-semibold">Fleet overview</h2><p className="mt-1 text-xs text-muted-foreground">Units and their latest reported status</p></div><button className="flex items-center gap-1.5 text-xs font-semibold text-primary">Fleet management <ChevronRight size={14} /></button></div><div className="grid gap-3 px-5 pb-5 sm:grid-cols-3 sm:px-6">{[{id:'AMB-04',driver:'Mina Ibrahim',location:'Maadi, Cairo',status:'En route',tone:'tone-route',time:'Updated 2 min ago'},{id:'AMB-02',driver:'Hassan Farouk',location:'New Cairo, Cairo',status:'Assigned',tone:'tone-assigned',time:'Updated 5 min ago'},{id:'AMB-07',driver:'Unassigned',location:'Nasr City, Cairo',status:'Available',tone:'tone-available',time:'Updated 1 min ago'}].map(unit=><div key={unit.id} className="rounded-xl border border-border p-3.5"><div className="flex items-center justify-between"><span className="flex items-center gap-2 text-xs font-semibold"><Ambulance size={15} className="text-primary" />{unit.id}</span><Status tone={unit.tone}>{unit.status}</Status></div><p className="mt-3 text-xs font-medium">{unit.driver}</p><p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground"><MapPin size={11} />{unit.location}</p><p className="mt-3 border-t border-border pt-2.5 text-[10px] text-muted-foreground">{unit.time} · simulated location</p></div>)}</div></section>
      <section className="overflow-hidden rounded-2xl border border-border bg-card"><div className="flex items-center justify-between px-5 py-4"><div><h2 className="text-sm font-semibold">Operational activity</h2><p className="mt-1 text-xs text-muted-foreground">Latest coordination updates</p></div><button className="text-xs font-medium text-primary">View log</button></div><div className="px-5 pb-4"><div className="activity-item"><span className="activity-icon"><Check size={14} /></span><div><p className="text-xs leading-5"><strong>AMB-04</strong> acknowledged request <strong>EPS-2408</strong></p><p className="mt-1 text-[10px] text-muted-foreground">10:44 AM · Maadi, Cairo</p></div></div><div className="activity-item"><span className="activity-icon"><Siren size={14} /></span><div><p className="text-xs leading-5">New <strong>critical</strong> request created</p><p className="mt-1 text-[10px] text-muted-foreground">10:42 AM · EPS-2408</p></div></div><div className="activity-item"><span className="activity-icon"><Ambulance size={14} /></span><div><p className="text-xs leading-5"><strong>AMB-02</strong> assigned to EPS-2407</p><p className="mt-1 text-[10px] text-muted-foreground">10:38 AM · Dispatcher confirmed</p></div></div></div></section>
    </div>
    <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-accent/45 px-4 py-3.5"><span className="mt-0.5 text-primary"><MapPin size={16} /></span><div><p className="text-xs font-semibold">Location information is simulated</p><p className="mt-1 text-[11px] leading-5 text-muted-foreground">Vehicle positions and timestamps are fictional prototype data, not live GPS. Use the Live Map section to explore the simulated fleet view.</p></div></div>
  </>
}

function DriverAssignment() {
  const [status, setStatus] = useState(0)
  const steps = ['Acknowledge assignment', 'Start trip', 'Mark arrived', 'Complete trip']
  const statusLabels = ['Awaiting acknowledgement', 'Acknowledged', 'En route', 'Arrived', 'Completed']
  const [times, setTimes] = useState<string[]>([])
  const advance = () => { if (status < steps.length) { setTimes((prev) => [...prev, new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })]); setStatus((prev) => prev + 1) } }
  return <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[1.35fr_.8fr]"><section className="rounded-2xl border border-border bg-card"><div className="border-b border-border px-5 py-4 sm:px-6"><div className="flex items-center justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[.13em] text-primary">Current assignment</p><h2 className="mt-1 text-xl font-semibold">EPS-2408</h2></div><Status tone={status >= 4 ? 'tone-available' : 'tone-route'}>{statusLabels[status]}</Status></div></div><div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6"><div><p className="text-[10px] font-semibold uppercase tracking-[.1em] text-muted-foreground">Pickup location</p><p className="mt-2 text-sm font-semibold">Maadi, Cairo</p><p className="mt-1 text-xs text-muted-foreground">Corniche El Nile, near Maadi bridge</p></div><div><p className="text-[10px] font-semibold uppercase tracking-[.1em] text-muted-foreground">Destination</p><p className="mt-2 text-sm font-semibold">Dar Al Fouad Hospital</p><p className="mt-1 text-xs text-muted-foreground">6th of October City, Giza</p></div><div><p className="text-[10px] font-semibold uppercase tracking-[.1em] text-muted-foreground">Assigned vehicle</p><p className="mt-2 text-sm font-semibold">AMB-04 · Advanced Life Support</p></div><div><p className="text-[10px] font-semibold uppercase tracking-[.1em] text-muted-foreground">Priority</p><Status tone="tone-critical">Critical</Status></div></div><div className="mx-5 mb-5 rounded-xl bg-accent/60 p-4 sm:mx-6"><p className="text-xs font-semibold">Operational notes</p><p className="mt-1.5 text-xs leading-5 text-muted-foreground">Confirm the pickup location with dispatch before departure. Patient-identifying information is not shown in this prototype.</p></div><div className="border-t border-border p-5 sm:px-6"><button onClick={advance} disabled={status >= steps.length} className="eps-primary-button min-h-12 w-full text-sm disabled:cursor-not-allowed disabled:opacity-50">{status >= steps.length ? 'Trip complete' : steps[status]} <ChevronRight size={16} /></button></div></section><section className="rounded-2xl border border-border bg-card p-5 sm:p-6"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-accent text-primary"><Ambulance size={19} /></span><div><h2 className="text-sm font-semibold">Trip progress</h2><p className="text-xs text-muted-foreground">Updates recorded on this device</p></div></div><div className="mt-6">{['Request created', ...steps.slice(0, status)].map((step, i) => <div key={step} className="driver-step"><span className={`driver-step-dot ${i <= status ? 'step-done' : ''}`}>{i <= status && <Check size={10} />}</span><div><p className="text-xs font-medium">{step}</p><p className="mt-1 text-[10px] text-muted-foreground">{i === 0 ? '10:42 AM' : times[i - 1] || 'Pending'}</p></div></div>)}</div><div className="mt-5 rounded-lg border border-border p-3 text-[10px] leading-4 text-muted-foreground">Prototype workflow · Status changes are local and do not notify dispatch.</div></section></div>
}

export default function EpsApp() {
  const [entered, setEntered] = useState(false)
  const [role, setRole] = useState<Role>('Dispatcher')
  return entered ? <Dashboard role={role} onSignOut={() => setEntered(false)} /> : <Login role={role} setRole={setRole} onEnter={() => setEntered(true)} />
}
