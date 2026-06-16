import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

export default function RatioPolarity() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [tap1Ratio, setTap1Ratio] = useState('')
  const [tap2Ratio, setTap2Ratio] = useState('')
  const [tap3Ratio, setTap3Ratio] = useState('')
  const [tap4Ratio, setTap4Ratio] = useState('')
  const [tap5Ratio, setTap5Ratio] = useState('')
  const [polarity, setPolarity] = useState('减极性')
  const [designRatio, setDesignRatio] = useState('')
  const [operator, setOperator] = useState('')
  const [inspector, setInspector] = useState('')

  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'ratio-polarity') : []

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'factory-test',
      subProcess: 'ratio-polarity',
      operator,
      inspector,
      params: {
        tap1Ratio: Number(tap1Ratio), tap2Ratio: Number(tap2Ratio), tap3Ratio: Number(tap3Ratio),
        tap4Ratio: Number(tap4Ratio), tap5Ratio: Number(tap5Ratio), polarity, designRatio: Number(designRatio),
      },
      result: 'pending',
    })
    setTap1Ratio(''); setTap2Ratio(''); setTap3Ratio(''); setTap4Ratio(''); setTap5Ratio('')
    setPolarity('减极性'); setDesignRatio(''); setOperator(''); setInspector('')
  }

  const ic = 'w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100'
  const lc = 'text-sm text-steel-300'

  const columns = [
    { key: 'tap1Ratio', label: '分接1' },
    { key: 'tap3Ratio', label: '分接3(额定)' },
    { key: 'polarity', label: '极性' },
    { key: 'designRatio', label: '设计变比' },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: any) => new Date(v).toLocaleString() },
  ]
  const data = records.map(r => ({ ...r.params, operator: r.operator, result: r.result, timestamp: r.timestamp }))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="变比极性测试" onSubmit={handleSubmit}>
        <div className="space-y-1"><label className={lc}>分接1变比</label><input type="number" value={tap1Ratio} onChange={e => setTap1Ratio(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>分接2变比</label><input type="number" value={tap2Ratio} onChange={e => setTap2Ratio(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>分接3变比</label><input type="number" value={tap3Ratio} onChange={e => setTap3Ratio(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>分接4变比</label><input type="number" value={tap4Ratio} onChange={e => setTap4Ratio(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>分接5变比</label><input type="number" value={tap5Ratio} onChange={e => setTap5Ratio(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>极性</label><select value={polarity} onChange={e => setPolarity(e.target.value)} className={ic}><option value="减极性">减极性</option><option value="加极性">加极性</option></select></div>
        <div className="space-y-1"><label className={lc}>设计变比</label><input type="number" value={designRatio} onChange={e => setDesignRatio(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>操作人员</label><input type="text" value={operator} onChange={e => setOperator(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>质检人员</label><input type="text" value={inspector} onChange={e => setInspector(e.target.value)} className={ic} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  )
}
