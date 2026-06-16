import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

const init = { fittingSequence: '', insulationDistance: '', pressingForce: '', assemblyDimension: '', operator: '', inspector: '' }

export default function InsulationFitting() {
  const { addRecord, selectedOrderId, getRecordsBySubProcess } = useStore()
  const [form, setForm] = useState(init)

  const records = selectedOrderId
    ? getRecordsBySubProcess(selectedOrderId, 'insulation-fitting')
    : []

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }))

  const onSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'body-assembly',
      subProcess: 'insulation-fitting',
      operator: form.operator,
      inspector: form.inspector,
      params: {
        fittingSequence: form.fittingSequence,
        insulationDistance: Number(form.insulationDistance),
        pressingForce: Number(form.pressingForce),
        assemblyDimension: form.assemblyDimension,
      },
      result: 'pending',
    })
    setForm(init)
  }

  const columns = [
    { key: 'fittingSequence', label: '套装顺序', render: (_: any, r: any) => r.params.fittingSequence },
    { key: 'insulationDistance', label: '绝缘距离', render: (_: any, r: any) => r.params.insulationDistance },
    { key: 'pressingForce', label: '压紧力', render: (_: any, r: any) => r.params.pressingForce },
    { key: 'assemblyDimension', label: '装配尺寸', render: (_: any, r: any) => r.params.assemblyDimension },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: string) => new Date(v).toLocaleString() },
  ]

  const inputCls = 'w-full bg-steel-700 border border-steel-600 text-steel-100 rounded px-3 py-2'
  const labelCls = 'text-steel-300 text-sm'

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="绝缘件套装" onSubmit={onSubmit}>
        <div className="col-span-2">
          <label className={labelCls}>套装顺序</label>
          <input className={inputCls} value={form.fittingSequence} onChange={(e) => set('fittingSequence', e.target.value)} placeholder="撑条→垫块→绝缘纸板→围屏" />
        </div>
        <div><label className={labelCls}>绝缘距离(mm)</label><input type="number" className={inputCls} value={form.insulationDistance} onChange={(e) => set('insulationDistance', e.target.value)} /></div>
        <div><label className={labelCls}>器身压紧力(kN)</label><input type="number" className={inputCls} value={form.pressingForce} onChange={(e) => set('pressingForce', e.target.value)} /></div>
        <div><label className={labelCls}>装配尺寸</label><input className={inputCls} value={form.assemblyDimension} onChange={(e) => set('assemblyDimension', e.target.value)} /></div>
        <div><label className={labelCls}>操作人员</label><input className={inputCls} value={form.operator} onChange={(e) => set('operator', e.target.value)} /></div>
        <div><label className={labelCls}>质检人员</label><input className={inputCls} value={form.inspector} onChange={(e) => set('inspector', e.target.value)} /></div>
      </DataForm>
      <DataTable columns={columns} data={records} />
    </div>
  )
}
