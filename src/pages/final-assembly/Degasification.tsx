import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

export default function Degasification() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [vacuumLevel, setVacuumLevel] = useState('')
  const [degasTime, setDegasTime] = useState('')
  const [gasContent, setGasContent] = useState('')
  const [operator, setOperator] = useState('')
  const [inspector, setInspector] = useState('')

  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'degasification') : []

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'final-assembly',
      subProcess: 'degasification',
      operator,
      inspector,
      params: { vacuumLevel: Number(vacuumLevel), degasTime: Number(degasTime), gasContent: Number(gasContent) },
      result: 'pending',
    })
    setVacuumLevel(''); setDegasTime(''); setGasContent(''); setOperator(''); setInspector('')
  }

  const ic = 'w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100'
  const lc = 'text-sm text-steel-300'

  const columns = [
    { key: 'vacuumLevel', label: '真空度(Pa)' },
    { key: 'degasTime', label: '脱气时间(h)' },
    { key: 'gasContent', label: '含气量(%)' },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: any) => new Date(v).toLocaleString() },
  ]
  const data = records.map(r => ({ ...r.params, operator: r.operator, result: r.result, timestamp: r.timestamp }))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="真空脱气" onSubmit={handleSubmit}>
        <div className="space-y-1"><label className={lc}>脱气真空度(Pa)</label><input type="number" value={vacuumLevel} onChange={e => setVacuumLevel(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>脱气时间(h)</label><input type="number" value={degasTime} onChange={e => setDegasTime(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>含气量(%)</label><input type="number" value={gasContent} onChange={e => setGasContent(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>操作人员</label><input type="text" value={operator} onChange={e => setOperator(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>质检人员</label><input type="text" value={inspector} onChange={e => setInspector(e.target.value)} className={ic} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  )
}
