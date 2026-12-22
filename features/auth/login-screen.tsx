'use client'

import { useState } from 'react'
import { Brand } from '@/components/shared/brand'
import { MapPin, Ambulance, ShieldCheck, ChevronRight, ArrowUpRight } from 'lucide-react'
import { type Role } from '@/lib/eps-roles'
import { RoleRadioGroup } from './role-radio-group'

export function Login({ onEnter, role, setRole }: { onEnter: () => void; role: Role | null; setRole: (role: Role) => void }) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
      setError('Enter a valid email and a password of at least 6 characters.')
      return
    }
    if (role === null) {
      setError('Select a role in Demo workspace to continue.')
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
            <label className="flex flex-col gap-2 text-sm font-medium text-foreground">Work email<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="username" placeholder="name@hospital.com" className="eps-input" aria-label="Work email" /></label>
            <label className="flex flex-col gap-2 text-sm font-medium text-foreground">Password<div className="relative"><input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" className="eps-input pr-16" aria-label="Password" /><button type="button" className="input-action" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <div className="flex items-center justify-between text-sm"><label className="flex cursor-pointer items-center gap-2 text-muted-foreground"><input type="checkbox" className="size-4 accent-primary" /><span className="flex flex-col"><span>Remember me</span><span className="block text-[11px] text-muted-foreground">Use only on a private device</span></span></label><button type="button" className="font-medium text-primary hover:underline">Forgot password?</button></div>
            <button type="submit" className="eps-primary-button mt-1">Sign in <ChevronRight size={16} /></button>
          </form>
          <div className="my-7 flex items-center gap-4"><div className="h-px flex-1 bg-border" /><span className="text-[11px] font-medium uppercase tracking-[.12em] text-muted-foreground">or explore the prototype</span><div className="h-px flex-1 bg-border" /></div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-start gap-3"><div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"><ShieldCheck size={17} /></div><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-foreground">Demo workspace</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Choose a role to preview its interface. No real account required.</p></div></div>
            <p id="role-group-label" className="mt-4 block text-xs font-medium text-muted-foreground">Preview as</p>
            <div className="mt-2"><RoleRadioGroup value={role} onChange={setRole} /></div>
            <button
              type="button"
              onClick={onEnter}
              disabled={role === null}
              aria-describedby={role === null ? 'demo-role-hint' : undefined}
              className="eps-primary-button mt-3 w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enter demo workspace <ArrowUpRight size={15} />
            </button>
            {role === null && (
              <p id="demo-role-hint" className="mt-2 text-center text-xs text-muted-foreground">
                Select a role to continue.
              </p>
            )}
          </div>
          <p className="mt-6 text-center text-[11px] leading-5 text-muted-foreground">By continuing, you agree to the hospital&apos;s access and privacy policies.<br />Prototype only · All operational data is fictional.</p>
        </div>
        <div className="flex items-center justify-between text-[11px] text-muted-foreground"><span>© 2025 EPS</span><button className="hover:text-foreground">Need help?</button></div>
      </section>
    </main>
  )
}
