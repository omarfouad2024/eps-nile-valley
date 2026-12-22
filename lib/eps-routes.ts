import type { Role } from './eps-roles'

export function homeFor(role: Role): '/driver' | '/dashboard' {
  return role === 'Ambulance Driver' ? '/driver' : '/dashboard'
}
