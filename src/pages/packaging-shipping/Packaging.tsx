import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

export default function Packaging() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [packagingMethod, setPackagingMethod] = useState('箱式')
  const [shockProof, setShockProof] = useState('有')
  const [moistureProof, setMoistureProof] = useState('有')
  const [appearanceCheck, setAppearanceCheck] = useState('合格')
  const [operator, setOperator] = useState('')
  const [inspector, setInspector] = useState('')

  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'packaging') : []

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'packaging-shipping',
      subProcess: 'packaging',
      operator,
      inspector,
      params: { packagingMethod, shockProof, moistureProof, appearanceCheck },
      result: 'pending',
    })
    setPackagingMethod('箱式'); setShockProof('有'); setMoistureProof('有'); setAppearanceCheck('合格'); setOperator(''); setInspector('')
  }

  const ic = 'w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100'
  const lc = 'text-sm text-steel-300'

  const columns = [
    { key: 'packagingMethod', label: '包装方式' },
    { key: 'shockProof', label: '防震' },
    { key: 'moistureProof', label: '防潮' },
    { key: 'appearanceCheck', label: '外观' },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: any) => new Date(v).toLocaleString() },
  ]
  const data = records.map(r => ({ ...r.params, operator: r.operator, result: r.result, timestamp: r.timestamp }))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="包装记录" onSubmit={handleSubmit}>
        <div className="space-y-1"><label className={lc}>包装方式</label><select value={packagingMethod} onChange={e => setPackagingMethod(e.target.value)} className={ic}><option value="箱式">箱式</option><option value="敞开式">敞开式</option><option value="框架式">框架式</option></select></div>
        <div className="space-y-1"><label className={lc}>防震措施</label><select value={shockProof} onChange={e => setShockProof(e.target.value)} className={ic}><option value="有">有</option><option value="无">无</option></select></div>
        <div className="space-y-1"><label className={lc}>防潮措施</label><select value={moistureProof} onChange={e => setMoistureProof(e.target.value)} className={ic}><option value="有">有</option><option value="无">无</option></select></div>
        <div className="space-y-1"><label className={lc}>外观检查</label><select value={appearanceCheck} onChange={e => setAppearanceCheck(e.target.value)} className={ic}><option value="合格">合格</option><option value="不合格">不合格</option></select></div>
        <div className="space-y-1"><label className={lc}>操作人员</label><input type="text" value={operator} onChange={e => setOperator(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>质检人员</label><input type="text" value={inspector} onChange={e => setInspector(e.target.value)} className={ic} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  )
}
