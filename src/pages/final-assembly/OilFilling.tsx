import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

const init = { oilVolume: '', oilModel: '', sealPressure: '', leakTest: '无泄漏', operator: '', inspector: '' }
const leakOptions = ['无泄漏', '轻微泄漏', '严重泄漏']

export default function OilFilling() {
  const { addRecord, selectedOrderId, getRecordsBySubProcess } = useStore()
  const [form, setForm] = useState(init)

  const records = selectedOrderId
    ? getRecordsBySubProcess(selectedOrderId, 'oil-filling')
    : []

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }))

  const onSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'final-assembly',
      subProcess: 'oil-filling',
      operator: form.operator,
      inspector: form.inspector,
      params: {
        oilVolume: Number(form.oilVolume),
        oilModel: form.oilModel,
        sealPressure: Number(form.sealPressure),
        leakTest: form.leakTest,
      },
      result: 'pending',
    })
    setForm(init)
  }

  const columns = [
    { key: 'oilVolume', label: '注油量', render: (_: any, r: any) => `${r.params.oilVolume}L` },
    { key: 'oilModel', label: '油品型号', render: (_: any, r: any) => r.params.oilModel },
    { key: 'sealPressure', label: '密封压力', render: (_: any, r: any) => `${r.params.sealPressure}MPa` },
    { key: 'leakTest', label: '泄漏检测', render: (_: any, r: any) => r.params.leakTest },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: string) => new Date(v).toLocaleString() },
  ]

  const inputCls = 'w-full bg-steel-700 border border-steel-600 text-steel-100 rounded px-3 py-2'
  const labelCls = 'text-steel-300 text-sm'

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="油箱密封注油" onSubmit={onSubmit}>
        <div><label className={labelCls}>注油量(L)</label><input type="number" className={inputCls} value={form.oilVolume} onChange={(e) => set('oilVolume', e.target.value)} /></div>
        <div><label className={labelCls}>油品型号</label><input className={inputCls} value={form.oilModel} onChange={(e) => set('oilModel', e.target.value)} /></div>
        <div><label className={labelCls}>密封试验压力(MPa)</label><input type="number" className={inputCls} value={form.sealPressure} onChange={(e) => set('sealPressure', e.target.value)} /></div>
        <div>
          <label className={labelCls}>泄漏检测结果</label>
          <select className={inputCls} value={form.leakTest} onChange={(e) => set('leakTest', e.target.value)}>
            {leakOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div><label className={labelCls}>操作人员</label><input className={inputCls} value={form.operator} onChange={(e) => set('operator', e.target.value)} /></div>
        <div><label className={labelCls}>质检人员</label><input className={inputCls} value={form.inspector} onChange={(e) => set('inspector', e.target.value)} /></div>
      </DataForm>
      <DataTable columns={columns} data={records} />
    </div>
  )
}
