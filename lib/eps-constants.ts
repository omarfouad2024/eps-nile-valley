import demoData from '@/data/eps-demo.json'
import {
  Activity,
  Ambulance,
  Clock3,
  LayoutDashboard,
  MapPin,
  Navigation,
  Settings2,
  Siren,
} from 'lucide-react'

export const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, group: 'Workspace' },
  { label: 'Emergency Requests', icon: Siren, group: 'Workspace', count: '03' },
  { label: 'Fleet Management', icon: Ambulance, group: 'Workspace' },
  { label: 'Live Map', icon: MapPin, group: 'Workspace' },
  { label: 'Trips', icon: Activity, group: 'Workspace' },
  { label: 'Analytics', icon: Clock3, group: 'Insights' },
  { label: 'Traffic Simulation', icon: Navigation, group: 'Insights' },
  { label: 'Users & Settings', icon: Settings2, group: 'Administration' },
]

export const requests = demoData.requests.map((request) => ({
  id: request.id,
  area: request.pickup,
  destination: request.destination,
  priority: request.priority,
  status: request.status,
  unit: request.ambulanceId ?? '—',
  time: request.createdAt,
  color: request.priority === 'Critical' ? 'critical' : request.priority === 'High' ? 'high' : 'standard',
}))
