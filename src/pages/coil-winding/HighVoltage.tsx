import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

const columns = [
  { key: 'coilNo', label: '线圈编号' },
  { key: 'wireSpec', label: '导线规格' },
  { key: 'turns', label: '匝数' },
  { key: 'layers', label: '层数' },
  { key: 'tapPosition', label: '分接位置' },
  { key: 'tension', label: '张力' },
  { key: 'result', label: '质检结果', render: (val: string) => <QualityBadge result={val as 'qualified' | 'unqualified' | 'pending'} /> },
  { key: 'timestamp', label: '时间' },
]

export default function HighVoltage() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [form, setForm] = useState({
    coilNo: '',
    wireSpec: '',
    wireArea: 0,
    turns: 0,
    layers: 0,
    tapPosition: '',
    tension: 0,
    insulationLayer: '',
    operator: '',
    inspector: '',
  })

  const records = selectedOrderId
    ? getRecordsBySubProcess(selectedOrderId, 'high-voltage-winding')
    : []

  const tableData = records.map((r) => ({
    coilNo: r.params.coilNo ?? '',
    wireSpec: r.params.wireSpec ?? '',
    turns: r.params.turns ?? '',
    layers: r.params.layers ?? '',
    tapPosition: r.params.tapPosition ?? '',
    tension: r.params.tension ?? '',
    result: r.result,
    timestamp: r.timestamp ? new Date(r.timestamp).toLocaleString('zh-CN') : '',
  }))

  const update = (key: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = () => {
    if (!selectedOrderId || !form.coilNo) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'coil-winding',
      subProcess: 'high-voltage-winding',
      operator: form.operator,
      inspector: form.inspector,
      params: { ...form },
      result: 'pending',
    })
    setForm({ coilNo: '', wireSpec: '', wireArea: 0, turns: 0, layers: 0, tapPosition: '', tension: 0, insulationLayer: '', operator: '', inspector: '' })
  }

  return (
    <div className="flex gap-6">
      <div className="w-[420px] shrink-0">
        <DataForm title="高压线圈绕制" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm text-steel-300">线圈编号</label>
              <input className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.coilNo} onChange={(e) => update('coilNo', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">导线规格</label>
              <input className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.wireSpec} onChange={(e) => update('wireSpec', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">导线截面积(mm²)</label>
              <input type="number" className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.wireArea} onChange={(e) => update('wireArea', +e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">匝数</label>
              <input type="number" className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.turns} onChange={(e) => update('turns', +e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">层数</label>
              <input type="number" className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.layers} onChange={(e) => update('layers', +e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">分接位置</label>
              <input className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.tapPosition} onChange={(e) => update('tapPosition', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">绕制张力(N)</label>
              <input type="number" className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.tension} onChange={(e) => update('tension', +e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">绝缘层材料</label>
              <input className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.insulationLayer} onChange={(e) => update('insulationLayer', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">操作人员</label>
              <input className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.operator} onChange={(e) => update('operator', e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-steel-300">质检人员</label>
              <input className="w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100" value={form.inspector} onChange={(e) => update('inspector', e.target.value)} />
            </div>
          </div>
        </DataForm>
      </div>
      <div className="min-w-0 flex-1">
        <DataTable columns={columns} data={tableData} />
      </div>
    </div>
  )
}
