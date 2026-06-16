import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Column {
  key: string
  label: string
  render?: (val: any, row: any) => ReactNode
}

interface DataTableProps {
  columns: Column[]
  data: any[]
  onRowClick?: (row: any) => void
}

export default function DataTable({ columns, data, onRowClick }: DataTableProps) {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-steel-300">
        <Inbox className="mb-2 h-10 w-10" />
        <p className="text-sm">暂无数据</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-steel-700">
            {columns.map((col) => (
              <th key={col.key} className="px-3 py-2 text-left font-medium text-steel-200">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              onClick={() => onRowClick?.(row)}
              className={cn(
                'border-b border-steel-700 transition-colors',
                rowIdx % 2 === 0 ? 'bg-steel-800' : 'bg-steel-900',
                onRowClick && 'cursor-pointer hover:bg-steel-700'
              )}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-3 py-2 text-steel-100">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
