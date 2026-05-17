import React, { useState } from 'react'
import { Plus, DollarSign, Search, Filter } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useExpenses } from '../hooks'

const CATEGORIES = ['Parts & Materials', 'Utilities', 'Salaries', 'Maintenance', 'Other']
const CATEGORY_COLOR = {
  'Parts & Materials': 'bg-blue-100 text-blue-700',
  Utilities: 'bg-yellow-100 text-yellow-700',
  Salaries: 'bg-purple-100 text-purple-700',
  Maintenance: 'bg-orange-100 text-orange-700',
  Other: 'bg-gray-100 text-gray-700',
}

export default function Expenses() {
  const { data: expenses, loading } = useExpenses()
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('all')

  const filtered = expenses.filter(e => {
    const q = search.toLowerCase()
    const match = (e.description || '').toLowerCase().includes(q) || (e.vendor || '').toLowerCase().includes(q)
    const cat = catFilter === 'all' || e.category === catFilter
    return match && cat
  })

  const totalExpenses = expenses.reduce((s, e) => s + (e.amount || 0), 0)

  const summaryCards = [
    { label: 'Total (Month)', value: `₹${(totalExpenses / 1000).toFixed(0)}K`, color: 'text-gray-900' },
    { label: 'Parts & Materials', value: `₹${(expenses.filter(e => e.category === 'Parts & Materials').reduce((s, e) => s + e.amount, 0) / 1000).toFixed(0)}K`, color: 'text-blue-600' },
    { label: 'Salaries', value: `₹${(expenses.filter(e => e.category === 'Salaries').reduce((s, e) => s + e.amount, 0) / 1000).toFixed(0)}K`, color: 'text-purple-600' },
    { label: 'Utilities & Other', value: `₹${(expenses.filter(e => ['Utilities', 'Other', 'Maintenance'].includes(e.category)).reduce((s, e) => s + e.amount, 0) / 1000).toFixed(1)}K`, color: 'text-orange-600' },
  ]

  return (
    <div className="page-enter">
      <PageHeader
        title="Expenses"
        subtitle="Track business expenses and costs"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> Add Expense</button>}
      />

      {loading ? <LoadingSpinner fullPage /> : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            {summaryCards.map(s => (
              <div key={s.label} className="card">
                <div className="flex items-center gap-2 mb-2"><DollarSign size={14} className="text-gray-400" /></div>
                <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-gray-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="card mb-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search expenses..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
              </div>
              <div className="flex items-center gap-2">
                <Filter size={15} className="text-gray-400" />
                <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="input-field w-44">
                  <option value="all">All Categories</option>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="card p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="table-header">Description</th>
                    <th className="table-header hidden sm:table-cell">Category</th>
                    <th className="table-header hidden md:table-cell">Vendor</th>
                    <th className="table-header hidden md:table-cell">Payment</th>
                    <th className="table-header">Amount</th>
                    <th className="table-header">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-12 text-sm text-gray-400">No expenses found</td></tr>
                  ) : filtered.map(e => (
                    <ExpenseRow key={e.id} expense={e} categoryColor={CATEGORY_COLOR} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function ExpenseRow({ expense: e, categoryColor }) {
  return (
    <tr className="table-row">
      <td className="table-cell">
        <p className="text-sm font-medium text-gray-800 max-w-[200px] truncate">{e.description}</p>
        <p className="text-xs text-gray-400">{e.date}</p>
      </td>
      <td className="table-cell hidden sm:table-cell">
        <span className={`badge ${categoryColor[e.category] || 'bg-gray-100 text-gray-700'}`}>{e.category}</span>
      </td>
      <td className="table-cell hidden md:table-cell"><p className="text-sm text-gray-600">{e.vendor}</p></td>
      <td className="table-cell hidden md:table-cell"><p className="text-xs text-gray-500">{e.paid_by}</p></td>
      <td className="table-cell"><p className="text-sm font-bold text-gray-800">₹{(e.amount || 0).toLocaleString('en-IN')}</p></td>
      <td className="table-cell"><span className={`badge ${e.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>{e.status}</span></td>
    </tr>
  )
}
