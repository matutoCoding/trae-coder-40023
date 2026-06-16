import type { ReactNode, FormEvent } from 'react'

interface DataFormProps {
  title: string
  children: ReactNode
  onSubmit: () => void
}

export default function DataForm({ title, children, onSubmit }: DataFormProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-steel-600 bg-steel-700 p-6"
    >
      <div className="mb-6 border-l-4 border-amber-500 pl-3">
        <h2 className="text-lg font-semibold text-steel-50">{title}</h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="rounded-md bg-amber-500 px-6 py-2 text-sm font-medium text-steel-900 transition-colors hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-steel-700"
        >
          提交
        </button>
      </div>
    </form>
  )
}
