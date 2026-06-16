import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

const inputCls = 'w-full bg-steel-700 border border-steel-600 text-steel-100 rounded px-3 py-2'
const labelCls = 'block text-steel-300 text-sm mb-1'
const initForm = { batchNo: '', steelGrade: '', thickness: '', width: '', length: '', sheetCount: '', tolerance: '', operator: '', inspector: '' }

export default function Shearing() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [form, setForm] = useState(initForm)
  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'shearing') : []
  const update = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'core-stacking',
      subProcess: 'shearing',
      operator: form.operator,
      inspector: form.inspector,
      params: {
        batchNo: form.batchNo,
        steelGrade: form.steelGrade,
        thickness: Number(form.thickness),
        width: Number(form.width),
        length: Number(form.length),
        sheetCount: Number(form.sheetCount),
        tolerance: Number(form.tolerance),
      },
      result: 'pending',
    })
    setForm(initForm)
  }

  const columns = [
    { key: 'batchNo', label: '批次号', render: (_: any, row: any) => row.params.batchNo },
    { key: 'steelGrade', label: '牌号', render: (_: any, row: any) => row.params.steelGrade },
    { key: 'thickness', label: '厚度', render: (_: any, row: any) => row.params.thickness },
    { key: 'sheetCount', label: '片数', render: (_: any, row: any) => row.params.sheetCount },
    { key: 'tolerance', label: '公差', render: (_: any, row: any) => row.params.tolerance },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (val: any) => <QualityBadge result={val} /> },
    { key: 'timestamp', label: '时间', render: (val: any) => new Date(val).toLocaleString() },
  ]

  return (
    <div className="grid grid-cols-2 gap-6">
      <DataForm title="硅钢片剪切" onSubmit={handleSubmit}>
        <div><label className={labelCls}>剪切批次号</label><input className={inputCls} value={form.batchNo} onChange={(e) => update('batchNo', e.target.value)} /></div>
        <div><label className={labelCls}>硅钢片牌号</label><input className={inputCls} value={form.steelGrade} onChange={(e) => update('steelGrade', e.target.value)} /></div>
        <div><label className={labelCls}>片材厚度(mm)</label><input type="number" className={inputCls} value={form.thickness} onChange={(e) => update('thickness', e.target.value)} /></div>
        <div><label className={labelCls}>宽度(mm)</label><input type="number" className={inputCls} value={form.width} onChange={(e) => update('width', e.target.value)} /></div>
        <div><label className={labelCls}>长度(mm)</label><input type="number" className={inputCls} value={form.length} onChange={(e) => update('length', e.target.value)} /></div>
        <div><label className={labelCls}>剪切片数</label><input type="number" className={inputCls} value={form.sheetCount} onChange={(e) => update('sheetCount', e.target.value)} /></div>
        <div><label className={labelCls}>尺寸公差(mm)</label><input type="number" className={inputCls} value={form.tolerance} onChange={(e) => update('tolerance', e.target.value)} /></div>
        <div><label className={labelCls}>操作人员</label><input className={inputCls} value={form.operator} onChange={(e) => update('operator', e.target.value)} /></div>
        <div><label className={labelCls}>质检人员</label><input className={inputCls} value={form.inspector} onChange={(e) => update('inspector', e.target.value)} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <div className="mb-4 border-l-4 border-amber-500 pl-3">
          <h2 className="text-lg font-semibold text-steel-50">剪切记录</h2>
        </div>
        <DataTable columns={columns} data={records} />
      </div>
    </div>
  )
}
