import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuthProvider } from '@/features/auth/auth-context'
import { LoginRoute } from '@/features/auth/login-route'
import { Login } from '@/features/auth/login-screen'

const replaceMock = vi.fn()

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: replaceMock }),
}))

describe('login role selection and demo button', () => {
  beforeEach(() => {
    replaceMock.mockClear()
  })

  afterEach(() => {
    cleanup()
  })

  it('starts with no role selected and disables the Demo button with a hint', () => {
    const onEnter = vi.fn()
    render(<Login role={null} setRole={vi.fn()} onEnter={onEnter} />)

    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(4)
    for (const radio of radios) {
      expect(radio.getAttribute('aria-checked')).toBe('false')
    }
    expect(radios[0].getAttribute('tabindex')).toBe('0')
    expect(radios[1].getAttribute('tabindex')).toBe('-1')
    expect(radios[2].getAttribute('tabindex')).toBe('-1')
    expect(radios[3].getAttribute('tabindex')).toBe('-1')

    const demoButton = screen.getByRole('button', { name: /enter demo workspace/i })
    expect((demoButton as HTMLButtonElement).disabled).toBe(true)
    expect(demoButton.getAttribute('aria-describedby')).toBe('demo-role-hint')
    expect(screen.getByText('Select a role to continue.')).toBeTruthy()
  })

  it('clicking a role selects it and enables the Demo button', async () => {
    const user = userEvent.setup()
    render(
      <AuthProvider>
        <LoginRoute />
      </AuthProvider>,
    )

    const driverRadio = screen.getByRole('radio', { name: /ambulance driver/i })
    const demoButton = screen.getByRole('button', { name: /enter demo workspace/i })
    expect((demoButton as HTMLButtonElement).disabled).toBe(true)

    await user.click(driverRadio)

    expect(driverRadio.getAttribute('aria-checked')).toBe('true')
    expect(driverRadio.getAttribute('tabindex')).toBe('0')
    expect(screen.getByRole('radio', { name: /dispatcher/i }).getAttribute('aria-checked')).toBe('false')
    expect((demoButton as HTMLButtonElement).disabled).toBe(false)
    expect(demoButton.getAttribute('aria-describedby')).toBeNull()
    expect(screen.queryByText('Select a role to continue.')).toBeNull()
  })

  it('supports cyclic keyboard navigation across role radio buttons', async () => {
    const user = userEvent.setup()
    render(
      <AuthProvider>
        <LoginRoute />
      </AuthProvider>,
    )

    const radios = screen.getAllByRole('radio')
    radios[0].focus()

    await user.keyboard('{ArrowDown}')
    expect(radios[1].getAttribute('aria-checked')).toBe('true')
    expect(document.activeElement).toBe(radios[1])

    await user.keyboard('{ArrowUp}{ArrowUp}')
    expect(radios[3].getAttribute('aria-checked')).toBe('true')
    expect(document.activeElement).toBe(radios[3])

    await user.keyboard('{ArrowRight}')
    expect(radios[0].getAttribute('aria-checked')).toBe('true')
    expect(document.activeElement).toBe(radios[0])
  })

  it('shows an error when submitting valid credentials without selecting a role', async () => {
    const user = userEvent.setup()
    const onEnter = vi.fn()
    render(<Login role={null} setRole={vi.fn()} onEnter={onEnter} />)

    await user.type(screen.getByLabelText('Work email'), 'user@example.com')
    await user.type(screen.getByLabelText('Password'), 'secret12')
    await user.click(screen.getByRole('button', { name: /^sign in$/i }))

    expect(screen.getByRole('alert').textContent).toBe('Sign in is not available yet. Use the Demo workspace below to continue.')
    expect(onEnter).not.toHaveBeenCalled()
  })

  it('navigates to /driver when Ambulance Driver clicks Enter demo workspace', async () => {
    const user = userEvent.setup()
    render(
      <AuthProvider>
        <LoginRoute />
      </AuthProvider>,
    )

    await user.click(screen.getByRole('radio', { name: /ambulance driver/i }))
    await user.click(screen.getByRole('button', { name: /enter demo workspace/i }))

    expect(replaceMock).toHaveBeenCalledTimes(1)
    expect(replaceMock).toHaveBeenCalledWith('/driver')
  })

  it('navigates to /dashboard when Dispatcher clicks Enter demo workspace', async () => {
    const user = userEvent.setup()
    render(
      <AuthProvider>
        <LoginRoute />
      </AuthProvider>,
    )

    await user.click(screen.getByRole('radio', { name: /dispatcher/i }))
    await user.click(screen.getByRole('button', { name: /enter demo workspace/i }))

    expect(replaceMock).toHaveBeenCalledTimes(1)
    expect(replaceMock).toHaveBeenCalledWith('/dashboard')
  })
})
