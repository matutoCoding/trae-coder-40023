import { cn } from '@/lib/utils'

interface QualityBadgeProps {
  result: 'qualified' | 'unqualified' | 'pending'
}

const resultMap = {
  qualified: { label: '合格', className: 'bg-status-success/20 text-status-success border-status-success/30' },
  unqualified: { label: '不合格', className: 'bg-status-error/20 text-status-error border-status-error/30' },
  pending: { label: '待检', className: 'bg-status-warning/20 text-status-warning border-status-warning/30' },
}

export default function QualityBadge({ result }: QualityBadgeProps) {
  const { label, className } = resultMap[result]

  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium', className)}>
      {label}
    </span>
  )
}
