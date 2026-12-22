'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Dashboard } from '@/features/dashboard/dashboard'
import { useAuth } from '@/features/auth/auth-context'
import { homeFor } from '@/lib/eps-routes'

export function DashboardRoute() {
  const router = useRouter()
  const pathname = usePathname()
  const { role, signOut } = useAuth()
  const expected = role ? homeFor(role) : null
  useEffect(() => {
    if (!role) { router.replace('/login'); return }
    if (pathname !== expected) router.replace(expected!)
  }, [role, pathname, expected, router])
  if (!role || pathname !== expected) return null
  return <Dashboard role={role} onSignOut={() => { signOut(); router.replace('/login') }} />
}
