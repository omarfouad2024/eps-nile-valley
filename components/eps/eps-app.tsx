'use client'

import { useState } from 'react'
import { Login } from '@/features/auth/login-screen'
import { Dashboard } from '@/features/dashboard/dashboard'
import { type Role } from '@/lib/eps-roles'

export default function EpsApp() {
  const [entered, setEntered] = useState(false)
  const [role, setRole] = useState<Role>('Dispatcher')
  return entered ? <Dashboard role={role} onSignOut={() => setEntered(false)} /> : <Login role={role} setRole={setRole} onEnter={() => setEntered(true)} />
}
