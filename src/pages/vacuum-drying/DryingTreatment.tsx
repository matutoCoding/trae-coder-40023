import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

const init = { dryingTemp: '', maxTemp: '', vacuumLevel: '', minVacuum: '', dryingTime: '', moistureContent: '', operator: '', inspector: '' }

export default function DryingTreatment() {
  const { addRecord, selectedOrderId, getRecordsBySubProcess } = useStore()
  const [form, setForm] = useState(init)

  const records = selectedOrderId
    ? getRecordsBySubProcess(selectedOrderId, 'drying-treatment')
    : []

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }))

  const onSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'vacuum-drying',
      subProcess: 'drying-treatment',
      operator: form.operator,
      inspector: form.inspector,
      params: {
        dryingTemp: Number(form.dryingTemp),
        maxTemp: Number(form.maxTemp),
        vacuumLevel: Number(form.vacuumLevel),
        minVacuum: Number(form.minVacuum),
        dryingTime: Number(form.dryingTime),
        moistureContent: Number(form.moistureContent),
      },
      result: 'pending',
    })
    setForm(init)
  }

  const columns = [
    { key: 'dryingTemp', label: '温度', render: (_: any, r: any) => r.params.dryingTemp },
    { key: 'maxTemp', label: '最高温度', render: (_: any, r: any) => r.params.maxTemp },
    { key: 'vacuumLevel', label: '真空度', render: (_: any, r: any) => r.params.vacuumLevel },
    { key: 'dryingTime', label: '时间', render: (_: any, r: any) => `${r.params.dryingTime}h` },
    { key: 'moistureContent', label: '含水量', render: (_: any, r: any) => `${r.params.moistureContent}%` },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '记录时间', render: (v: string) => new Date(v).toLocaleString() },
  ]

  const inputCls = 'w-full bg-steel-700 border border-steel-600 text-steel-100 rounded px-3 py-2'
  const labelCls = 'text-steel-300 text-sm'

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="器身干燥处理" onSubmit={onSubmit}>
        <div><label className={labelCls}>干燥温度(°C)</label><input type="number" className={inputCls} value={form.dryingTemp} onChange={(e) => set('dryingTemp', e.target.value)} /></div>
        <div><label className={labelCls}>最高温度(°C)</label><input type="number" className={inputCls} value={form.maxTemp} onChange={(e) => set('maxTemp', e.target.value)} /></div>
        <div><label className={labelCls}>真空度(Pa)</label><input type="number" className={inputCls} value={form.vacuumLevel} onChange={(e) => set('vacuumLevel', e.target.value)} /></div>
        <div><label className={labelCls}>最低真空度(Pa)</label><input type="number" className={inputCls} value={form.minVacuum} onChange={(e) => set('minVacuum', e.target.value)} /></div>
        <div><label className={labelCls}>干燥时间(h)</label><input type="number" className={inputCls} value={form.dryingTime} onChange={(e) => set('dryingTime', e.target.value)} /></div>
        <div><label className={labelCls}>含水量(%)</label><input type="number" className={inputCls} value={form.moistureContent} onChange={(e) => set('moistureContent', e.target.value)} /></div>
        <div><label className={labelCls}>操作人员</label><input className={inputCls} value={form.operator} onChange={(e) => set('operator', e.target.value)} /></div>
        <div><label className={labelCls}>质检人员</label><input className={inputCls} value={form.inspector} onChange={(e) => set('inspector', e.target.value)} /></div>
      </DataForm>
      <DataTable columns={columns} data={records} />
    </div>
  )
}
