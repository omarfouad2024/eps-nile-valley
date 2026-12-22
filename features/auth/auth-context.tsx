'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Role } from '@/lib/eps-roles'

type AuthState = {
  role: Role | null
  signIn: (role: Role) => void
  signOut: () => void
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(null)
  const signIn = useCallback((r: Role) => setRole(r), [])
  const signOut = useCallback(() => setRole(null), [])
  const value = useMemo(() => ({ role, signIn, signOut }), [role, signIn, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
