import type { ReactNode } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  icon: ReactNode
  trend?: { value: number; label: string }
  accent?: 'amber' | 'success' | 'warning' | 'error'
}

const accentMap = {
  amber: 'bg-amber-500/20 text-amber-500',
  success: 'bg-status-success/20 text-status-success',
  warning: 'bg-status-warning/20 text-status-warning',
  error: 'bg-status-error/20 text-status-error',
}

export default function StatsCard({ title, value, icon, trend, accent = 'amber' }: StatsCardProps) {
  const isPositive = trend && trend.value >= 0

  return (
    <div className="group rounded-lg border border-steel-600 bg-steel-700 p-4 transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-steel-900/50">
      <div className="flex items-start gap-3">
        <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-full', accentMap[accent])}>
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm text-steel-200">{title}</p>
          <p className="mt-1 text-2xl font-bold text-steel-50">{value}</p>
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          {isPositive ? (
            <TrendingUp className="h-3.5 w-3.5 text-status-success" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-status-error" />
          )}
          <span className={cn(isPositive ? 'text-status-success' : 'text-status-error')}>
            {isPositive ? '+' : ''}{trend.value}%
          </span>
          <span className="text-steel-300">{trend.label}</span>
        </div>
      )}
    </div>
  )
}
