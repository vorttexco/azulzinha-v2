import {
  TrendingUp,
  BarChart3,
  Shield,
  Clock,
  CreditCard,
  Zap,
  Smartphone,
  RefreshCw,
  Settings,
  Link2,
  Wallet,
  Phone,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  BarChart3,
  Shield,
  Clock,
  CreditCard,
  Zap,
  Smartphone,
  RefreshCw,
  Settings,
  Link2,
  Wallet,
  Phone,
}

export function resolveIcon(name: string): LucideIcon {
  return iconMap[name] ?? CreditCard
}
