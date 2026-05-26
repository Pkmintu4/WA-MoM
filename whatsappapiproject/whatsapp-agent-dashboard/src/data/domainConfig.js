import {
  Shield,
  Bug,
  Cog,
  Code2,
  Cpu,
  Zap,
} from 'lucide-react'

export const DOMAINS = {
  Regulatory: {
    icon: Shield,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/15',
    border: 'border-emerald-500/30',
    badge: 'REGULATORY QA',
  },
  Testing: {
    icon: Bug,
    color: 'text-amber-400',
    bg: 'bg-amber-500/15',
    border: 'border-amber-500/30',
    badge: 'TESTING QA',
  },
  Mechanical: {
    icon: Cog,
    color: 'text-slate-300',
    bg: 'bg-slate-500/15',
    border: 'border-slate-500/30',
    badge: 'MECHANICAL QA',
  },
  Software: {
    icon: Code2,
    color: 'text-blue-400',
    bg: 'bg-blue-500/15',
    border: 'border-blue-500/30',
    badge: 'SOFTWARE QA',
  },
  Electrical: {
    icon: Cpu,
    color: 'text-violet-400',
    bg: 'bg-violet-500/15',
    border: 'border-violet-500/30',
    badge: 'ELECTRONICS QA',
  },
  ElectricalSystems: {
    icon: Zap,
    color: 'text-purple-400',
    bg: 'bg-purple-500/15',
    border: 'border-purple-500/30',
    badge: 'ELECTRICAL QA',
  },
}

export const DOMAIN_LIST = Object.keys(DOMAINS)
