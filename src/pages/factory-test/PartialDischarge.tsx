import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

export default function PartialDischarge() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [dischargeAmount, setDischargeAmount] = useState('')
  const [inceptionVoltage, setInceptionVoltage] = useState('')
  const [extinctionVoltage, setExtinctionVoltage] = useState('')
  const [frequency, setFrequency] = useState('')
  const [operator, setOperator] = useState('')
  const [inspector, setInspector] = useState('')

  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'partial-discharge') : []

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'factory-test',
      subProcess: 'partial-discharge',
      operator,
      inspector,
      params: {
        dischargeAmount: Number(dischargeAmount), inceptionVoltage: Number(inceptionVoltage),
        extinctionVoltage: Number(extinctionVoltage), frequency: Number(frequency),
      },
      result: 'pending',
    })
    setDischargeAmount(''); setInceptionVoltage(''); setExtinctionVoltage(''); setFrequency(''); setOperator(''); setInspector('')
  }

  const ic = 'w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100'
  const lc = 'text-sm text-steel-300'

  const columns = [
    { key: 'dischargeAmount', label: '局放量(pC)' },
    { key: 'inceptionVoltage', label: '起始电压(kV)' },
    { key: 'extinctionVoltage', label: '熄灭电压(kV)' },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: any) => new Date(v).toLocaleString() },
  ]
  const data = records.map(r => ({ ...r.params, operator: r.operator, result: r.result, timestamp: r.timestamp }))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="局部放电检测" onSubmit={handleSubmit}>
        <div className="space-y-1"><label className={lc}>局放量(pC)</label><input type="number" value={dischargeAmount} onChange={e => setDischargeAmount(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>放电起始电压(kV)</label><input type="number" value={inceptionVoltage} onChange={e => setInceptionVoltage(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>熄灭电压(kV)</label><input type="number" value={extinctionVoltage} onChange={e => setExtinctionVoltage(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>检测频率(MHz)</label><input type="number" value={frequency} onChange={e => setFrequency(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>操作人员</label><input type="text" value={operator} onChange={e => setOperator(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>质检人员</label><input type="text" value={inspector} onChange={e => setInspector(e.target.value)} className={ic} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  )
}
