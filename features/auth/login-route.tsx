'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Login } from '@/features/auth/login-screen'
import { useAuth } from '@/features/auth/auth-context'
import { homeFor } from '@/lib/eps-routes'
import type { Role } from '@/lib/eps-roles'

export function LoginRoute() {
  const router = useRouter()
  const { signIn } = useAuth()
  const [role, setRole] = useState<Role | null>(null)
  const onEnter = () => {
    if (!role) return
    signIn(role)
    router.replace(homeFor(role))
  }
  return <Login role={role} setRole={setRole} onEnter={onEnter} />
}
