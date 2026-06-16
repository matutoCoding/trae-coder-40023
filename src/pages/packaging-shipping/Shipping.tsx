import { useState } from 'react'
import { useStore } from '@/store/useStore'
import DataForm from '@/components/ui/DataForm'
import DataTable from '@/components/ui/DataTable'
import QualityBadge from '@/components/ui/QualityBadge'

export default function Shipping() {
  const { selectedOrderId, addRecord, getRecordsBySubProcess } = useStore()
  const [shippingNo, setShippingNo] = useState('')
  const [carrier, setCarrier] = useState('')
  const [destination, setDestination] = useState('')
  const [shippingDate, setShippingDate] = useState('')
  const [arrivalConfirm, setArrivalConfirm] = useState('未发货')
  const [operator, setOperator] = useState('')
  const [inspector, setInspector] = useState('')

  const records = selectedOrderId ? getRecordsBySubProcess(selectedOrderId, 'shipping') : []

  const handleSubmit = () => {
    if (!selectedOrderId) return
    addRecord({
      orderId: selectedOrderId,
      processType: 'packaging-shipping',
      subProcess: 'shipping',
      operator,
      inspector,
      params: { shippingNo, carrier, destination, shippingDate, arrivalConfirm },
      result: 'pending',
    })
    setShippingNo(''); setCarrier(''); setDestination(''); setShippingDate(''); setArrivalConfirm('未发货'); setOperator(''); setInspector('')
  }

  const ic = 'w-full rounded border border-steel-600 bg-steel-700 px-3 py-2 text-steel-100'
  const lc = 'text-sm text-steel-300'

  const columns = [
    { key: 'shippingNo', label: '发运单号' },
    { key: 'carrier', label: '承运方' },
    { key: 'destination', label: '目的地' },
    { key: 'shippingDate', label: '发运日期' },
    { key: 'arrivalConfirm', label: '到货状态' },
    { key: 'operator', label: '操作人' },
    { key: 'result', label: '质检结果', render: (v: any) => <QualityBadge result={v} /> },
    { key: 'timestamp', label: '时间', render: (v: any) => new Date(v).toLocaleString() },
  ]
  const data = records.map(r => ({ ...r.params, operator: r.operator, result: r.result, timestamp: r.timestamp }))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <DataForm title="发运管理" onSubmit={handleSubmit}>
        <div className="space-y-1"><label className={lc}>发运单号</label><input type="text" value={shippingNo} onChange={e => setShippingNo(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>承运方</label><input type="text" value={carrier} onChange={e => setCarrier(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>目的地</label><input type="text" value={destination} onChange={e => setDestination(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>发运日期</label><input type="date" value={shippingDate} onChange={e => setShippingDate(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>到货确认</label><select value={arrivalConfirm} onChange={e => setArrivalConfirm(e.target.value)} className={ic}><option value="未发货">未发货</option><option value="运输中">运输中</option><option value="已到货">已到货</option></select></div>
        <div className="space-y-1"><label className={lc}>操作人员</label><input type="text" value={operator} onChange={e => setOperator(e.target.value)} className={ic} /></div>
        <div className="space-y-1"><label className={lc}>质检人员</label><input type="text" value={inspector} onChange={e => setInspector(e.target.value)} className={ic} /></div>
      </DataForm>
      <div className="rounded-lg border border-steel-600 bg-steel-700 p-6">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  )
}
