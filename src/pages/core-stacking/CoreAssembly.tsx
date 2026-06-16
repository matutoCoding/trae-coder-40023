import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

const inputCls = 'w-full bg-steel-700 border border-steel-600 text-steel-100 rounded px-3 py-2'
const labelCls = 'block text-steel-300 text-sm mb-1'
const initForm = { layerCount: '', crossSection: '', stackThickness: '', stackTolerance: '', assemblyMethod: '', operator: '', inspector: '' }

export default function CoreAssembly() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [form, setForm] = useState(initForm)
  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'core-assembly') : []
  const update = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'core-stacking',
      subProcess: 'core-assembly',
      operator: form.operator,
      inspector: form.inspector,
      params: {
        layerCount: Number(form.layerCount),
        crossSection: Number(form.crossSection),
        stackThickness: Number(form.stackThickness),
        stackTolerance: Number(form.stackTolerance),
        assemblyMethod: form.assemblyMethod,
      },
      result: 'pending',
    })
    setForm(initForm)
  }

  const columns = [
    { key: 'layerCount', label: '层数', render: (_: any, row: any) => row.params.layerCount },
    { key: 'crossSection', label: '截面积', render: (_: any, row: any) => row.params.crossSection },
    { key: 'stackThickness', label: '叠厚', render: (_: any, row: any) => row.params.stackThickness },
    { key: 'stackTolerance', label: '公差', render: (_: any, row: any) => row.params.stackTolerance },
    { key: 'assemblyMethod', label: '方式', render: (_: any, row: any) => row.params.assemblyMethod },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (val: any) => <QualityBadge result={val} /> },
    { key: 'timestamp', label: '时间', render: (val: any) => new Date(val).toLocaleString() },
  ]

  return (
    <div className="grid grid-cols-2 gap-6">
      <DataForm title="铁芯叠装记录" onSubmit={handleSubmit}>
        <div><label className={labelCls}>叠装层数</label><input type="number" className={inputCls} value={form.layerCount} onChange={(e) => update('layerCount', e.target.value)} /></div>
        <div><label className={labelCls}>铁芯截面积(cm²)</label><input type="number" className={inputCls} value={form.crossSection} onChange={(e) => update('crossSection', e.target.value)} /></div>
        <div><label className={labelCls}>叠厚(mm)</label><input type="number" className={inputCls} value={form.stackThickness} onChange={(e) => update('stackThickness', e.target.value)} /></div>
        <div><label className={labelCls}>叠厚公差(mm)</label><input type="number" className={inputCls} value={form.stackTolerance} onChange={(e) => update('stackTolerance', e.target.value)} /></div>
        <div>
          <label className={labelCls}>叠装方式</label>
          <select className={inputCls} value={form.assemblyMethod} onChange={(e) => update('assemblyMethod', e.target.value)}>
            <option value="">请选择</option>
            <option value="步进搭接">步进搭接</option>
            <option value="多级步进搭接">多级步进搭接</option>
            <option value="对接">对接</option>
          </select>
        </div>
        <div><label className={labelCls}>操作人员</label><input className={inputCls} value={form.operator} onChange={(e) => update('operator', e.target.value)} /></div>
        <div><label className={labelCls}>质检人员</label><input className={inputCls} value={form.inspector} onChange={(e) => update('inspector', e.target.value)} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <div className="mb-4 border-l-4 border-amber-500 pl-3">
          <h2 className="text-lg font-semibold text-steel-50">叠装记录</h2>
        </div>
        <DataTable columns={columns} data={records} />
      </div>
    </div>
  )
}
