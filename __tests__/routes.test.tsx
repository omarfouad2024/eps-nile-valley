import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { useEffect } from 'react'
import { homeFor } from '@/lib/eps-routes'
import type { Role } from '@/lib/eps-roles'
import { AuthProvider, useAuth } from '@/features/auth/auth-context'
import { DashboardRoute } from '@/features/dashboard/dashboard-route'
import Home from '@/app/page'

const replaceMock = vi.fn()
const redirectMock = vi.fn()
let currentPathname = '/dashboard'

vi.mock('next/navigation', () => ({
  redirect: (url: string) => redirectMock(url),
  useRouter: () => ({ replace: replaceMock }),
  usePathname: () => currentPathname,
}))

function SignedIn({ role, children }: { role: Role; children: React.ReactNode }) {
  const { role: currentRole, signIn } = useAuth()
  useEffect(() => {
    signIn(role)
  }, [role, signIn])
  if (currentRole !== role) return null
  return <>{children}</>
}

describe('route and redirect behavior', () => {
  beforeEach(() => {
    replaceMock.mockClear()
    redirectMock.mockClear()
    currentPathname = '/dashboard'
  })

  afterEach(() => {
    cleanup()
  })

  it('homeFor maps Ambulance Driver to /driver and all other roles to /dashboard', () => {
    expect(homeFor('Ambulance Driver')).toBe('/driver')
    expect(homeFor('Dispatcher')).toBe('/dashboard')
    expect(homeFor('Operations Manager')).toBe('/dashboard')
    expect(homeFor('Hospital Administrator')).toBe('/dashboard')
  })

  it('Home page redirects to /login', () => {
    Home()
    expect(redirectMock).toHaveBeenCalledTimes(1)
    expect(redirectMock).toHaveBeenCalledWith('/login')
  })

  it('DashboardRoute redirects unauthenticated users to /login and renders nothing', async () => {
    currentPathname = '/dashboard'
    const { container } = render(
      <AuthProvider>
        <DashboardRoute />
      </AuthProvider>,
    )

    await waitFor(() => {
      expect(replaceMock).toHaveBeenCalledWith('/login')
    })
    expect(container.firstChild).toBeNull()
  })

  it('DashboardRoute redirects Dispatcher from /driver to /dashboard', async () => {
    currentPathname = '/driver'
    render(
      <AuthProvider>
        <SignedIn role="Dispatcher">
          <DashboardRoute />
        </SignedIn>
      </AuthProvider>,
    )

    await waitFor(() => {
      expect(replaceMock).toHaveBeenCalledWith('/dashboard')
    })
  })

  it('DashboardRoute redirects Ambulance Driver from /dashboard to /driver', async () => {
    currentPathname = '/dashboard'
    render(
      <AuthProvider>
        <SignedIn role="Ambulance Driver">
          <DashboardRoute />
        </SignedIn>
      </AuthProvider>,
    )

    await waitFor(() => {
      expect(replaceMock).toHaveBeenCalledWith('/driver')
    })
  })

  it('DashboardRoute renders the dashboard when Dispatcher visits /dashboard', async () => {
    currentPathname = '/dashboard'
    render(
      <AuthProvider>
        <SignedIn role="Dispatcher">
          <DashboardRoute />
        </SignedIn>
      </AuthProvider>,
    )

    expect(await screen.findByText('Good morning, Omar')).toBeTruthy()
    expect(replaceMock).not.toHaveBeenCalled()
  })
})
