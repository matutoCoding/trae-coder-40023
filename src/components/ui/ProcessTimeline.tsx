import { cn } from '@/lib/utils'

interface Stage {
  key: string
  label: string
  status: 'completed' | 'current' | 'pending'
}

interface ProcessTimelineProps {
  stages: Stage[]
}

const dotStyles = {
  completed: 'bg-status-success border-status-success',
  current: 'border-amber-500 bg-amber-500 animate-pulse',
  pending: 'border-steel-400 bg-transparent',
}

const lineStyles = {
  completed: 'bg-status-success',
  current: 'bg-amber-500/50',
  pending: 'bg-steel-600',
}

export default function ProcessTimeline({ stages }: ProcessTimelineProps) {
  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-max items-start gap-0 px-2 py-4">
        {stages.map((stage, idx) => {
          const isLast = idx === stages.length - 1
          const nextStatus = isLast ? null : stages[idx + 1]?.status
          const lineStatus = stage.status === 'completed' ? 'completed'
            : stage.status === 'current' ? 'current'
            : 'pending'

          return (
            <div key={stage.key} className="flex items-start">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'h-4 w-4 shrink-0 rounded-full border-2 transition-colors',
                    dotStyles[stage.status]
                  )}
                />
                <span className="mt-2 text-xs whitespace-nowrap text-steel-200">{stage.label}</span>
              </div>
              {!isLast && (
                <div className="flex h-4 items-center">
                  <div className={cn('h-0.5 w-12', lineStyles[lineStatus])} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
