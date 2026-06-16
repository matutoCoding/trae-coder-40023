import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

export default function WithstandVoltage() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [testVoltage, setTestVoltage] = useState('')
  const [duration, setDuration] = useState('')
  const [leakageCurrent, setLeakageCurrent] = useState('')
  const [testResult, setTestResult] = useState('通过')
  const [operator, setOperator] = useState('')
  const [inspector, setInspector] = useState('')

  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'withstand-voltage') : []

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'factory-test',
      subProcess: 'withstand-voltage',
      operator,
      inspector,
      params: { testVoltage: Number(testVoltage), duration: Number(duration), leakageCurrent: Number(leakageCurrent), testResult },
      result: 'pending',
    })
    setTestVoltage(''); setDuration(''); setLeakageCurrent(''); setTestResult('通过'); setOperator(''); setInspector('')
  }

  const ic = 'w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100'
  const lc = 'text-sm text-steel-300'

  const columns = [
    { key: 'testVoltage', label: '试验电压(kV)' },
    { key: 'duration', label: '时间(s)' },
    { key: 'leakageCurrent', label: '泄漏电流(mA)' },
    { key: 'testResult', label: '结果' },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: any) => new Date(v).toLocaleString() },
  ]
  const data = records.map(r => ({ ...r.params, operator: r.operator, result: r.result, timestamp: r.timestamp }))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="耐压试验" onSubmit={handleSubmit}>
        <div className="space-y-1"><label className={lc}>试验电压(kV)</label><input type="number" value={testVoltage} onChange={e => setTestVoltage(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>施加时间(s)</label><input type="number" value={duration} onChange={e => setDuration(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>泄漏电流(mA)</label><input type="number" value={leakageCurrent} onChange={e => setLeakageCurrent(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>试验结果</label><select value={testResult} onChange={e => setTestResult(e.target.value)} className={ic}><option value="通过">通过</option><option value="未通过">未通过</option></select></div>
        <div className="space-y-1"><label className={lc}>操作人员</label><input type="text" value={operator} onChange={e => setOperator(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>质检人员</label><input type="text" value={inspector} onChange={e => setInspector(e.target.value)} className={ic} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  )
}
