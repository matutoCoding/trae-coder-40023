import { Factory, AlertTriangle, Package, CheckCircle2, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import { PROCESS_MODULES, STAGE_ORDER, MODULE_LABELS } from '@/types'
import type { ProcessModule } from '@/types'
import RingProgress from '@/components/ui/RingProgress'
import StatsCard from '@/components/ui/StatsCard'
import ProcessTimeline from '@/components/ui/ProcessTimeline'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

const statusMap: Record<string, { label: string; result: 'qualified' | 'unqualified' | 'pending' }> = {
  completed: { label: '已完成', result: 'qualified' },
  in_progress: { label: '进行中', result: 'pending' },
  pending: { label: '待处理', result: 'unqualified' },
}

export default function Dashboard() {
  const { orders, records, selectedOrderId, getModuleProgress } = useStore()

  const inProgressCount = orders.filter((o) => o.status === 'in_progress').length
  const completedCount = orders.filter((o) => o.status === 'completed').length
  const unqualifiedCount = records.filter((r) => r.result === 'unqualified').length

  const selectedOrder = orders.find((o) => o.orderId === selectedOrderId)

  const ringItems = PROCESS_MODULES.map((m) => ({
    key: m.key,
    label: m.label,
    progress: selectedOrderId ? getModuleProgress(selectedOrderId, m.key) : 0,
  }))

  const timelineStages = STAGE_ORDER.map((stage) => {
    let status: 'completed' | 'current' | 'pending' = 'pending'
    if (selectedOrder) {
      if (selectedOrder.completedStages.includes(stage)) status = 'completed'
      else if (selectedOrder.currentStage === stage) status = 'current'
    }
    return { key: stage, label: MODULE_LABELS[stage], status }
  })

  const columns = [
    { key: 'orderId', label: '工单号' },
    { key: 'transformerModel', label: '变压器型号' },
    { key: 'capacity', label: '容量(kVA)' },
    { key: 'voltage', label: '电压(kV)' },
    { key: 'customer', label: '客户' },
    {
      key: 'currentStage',
      label: '当前工序',
      render: (val: ProcessModule) => MODULE_LABELS[val] ?? val,
    },
    {
      key: 'status',
      label: '状态',
      render: (val: string) => {
        const info = statusMap[val]
        if (!info) return val
        if (val === 'in_progress') {
          return (
            <span className="inline-flex items-center gap-1 text-amber-500">
              <Clock className="h-3.5 w-3.5" />
              {info.label}
            </span>
          )
        }
        return <QualityBadge result={info.result} />
      },
    },
    {
      key: 'action',
      label: '操作',
      render: (_: any, row: any) => (
        <Link
          to="/"
          className="text-amber-500 hover:text-amber-400 hover:underline"
        >
          查看详情
        </Link>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-4 gap-4">
        <StatsCard title="在制工单" value={inProgressCount} icon={<Factory className="h-5 w-5" />} accent="amber" />
        <StatsCard title="已完工单" value={completedCount} icon={<CheckCircle2 className="h-5 w-5" />} accent="success" />
        <StatsCard title="异常告警" value={unqualifiedCount} icon={<AlertTriangle className="h-5 w-5" />} accent="warning" />
        <StatsCard title="总记录数" value={records.length} icon={<Package className="h-5 w-5" />} accent="amber" />
      </div>

      <div className="rounded-lg border border-steel-600 bg-steel-700 p-4">
        <h2 className="mb-4 text-lg font-semibold text-steel-50">工序进度概览</h2>
        <div className="grid grid-cols-7 gap-2">
          {ringItems.map((item) => (
            <div key={item.key} className="relative flex items-center justify-center">
              <RingProgress value={item.progress} label={item.label} size={110} />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-steel-600 bg-steel-700 p-4">
        <h2 className="mb-2 text-lg font-semibold text-steel-50">生产流程时间线</h2>
        <ProcessTimeline stages={timelineStages} />
      </div>

      <div className="rounded-lg border border-steel-600 bg-steel-700 p-4">
        <h2 className="mb-4 text-lg font-semibold text-steel-50">生产工单</h2>
        <DataTable columns={columns} data={orders} />
      </div>
    </div>
  )
}
