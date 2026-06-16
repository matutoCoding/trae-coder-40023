import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

export default function NoLoad() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [noLoadCurrent, setNoLoadCurrent] = useState('')
  const [noLoadLoss, setNoLoadLoss] = useState('')
  const [standardLoss, setStandardLoss] = useState('')
  const [currentRatio, setCurrentRatio] = useState('')
  const [operator, setOperator] = useState('')
  const [inspector, setInspector] = useState('')

  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'no-load-test') : []

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'factory-test',
      subProcess: 'no-load-test',
      operator,
      inspector,
      params: {
        noLoadCurrent: Number(noLoadCurrent), noLoadLoss: Number(noLoadLoss),
        standardLoss: Number(standardLoss), currentRatio: Number(currentRatio),
      },
      result: 'pending',
    })
    setNoLoadCurrent(''); setNoLoadLoss(''); setStandardLoss(''); setCurrentRatio(''); setOperator(''); setInspector('')
  }

  const ic = 'w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100'
  const lc = 'text-sm text-steel-300'

  const columns = [
    { key: 'noLoadCurrent', label: '空载电流(A)' },
    { key: 'noLoadLoss', label: '空载损耗(W)' },
    { key: 'standardLoss', label: '标准损耗(W)' },
    { key: 'currentRatio', label: '损耗比(%)' },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: any) => new Date(v).toLocaleString() },
  ]
  const data = records.map(r => ({ ...r.params, operator: r.operator, result: r.result, timestamp: r.timestamp }))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="空载损耗试验" onSubmit={handleSubmit}>
        <div className="space-y-1"><label className={lc}>空载电流(A)</label><input type="number" value={noLoadCurrent} onChange={e => setNoLoadCurrent(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>空载损耗(W)</label><input type="number" value={noLoadLoss} onChange={e => setNoLoadLoss(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>标准损耗(W)</label><input type="number" value={standardLoss} onChange={e => setStandardLoss(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>空载电流比(%)</label><input type="number" value={currentRatio} onChange={e => setCurrentRatio(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>操作人员</label><input type="text" value={operator} onChange={e => setOperator(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>质检人员</label><input type="text" value={inspector} onChange={e => setInspector(e.target.value)} className={ic} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  )
}
