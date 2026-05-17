import React, { useState } from 'react'
import { Plus, DollarSign, Search, Filter } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockExpenses = [
  { id: 1, description: 'Spare parts purchase - Shree Auto Parts', category: 'Parts & Materials', amount: 45000, date: '2024-03-15', paidBy: 'UPI', vendor: 'Shree Auto Parts', status: 'Paid' },
  { id: 2, description: 'Electricity bill - March 2024', category: 'Utilities', amount: 8500, date: '2024-03-14', paidBy: 'Net Banking', vendor: 'MSEB', status: 'Paid' },
  { id: 3, description: 'Tyre stock purchase', category: 'Parts & Materials', amount: 28000, date: '2024-03-12', paidBy: 'Cheque', vendor: 'Mumbai Tyres Hub', status: 'Pending' },
  { id: 4, description: 'Staff salaries - March 2024', category: 'Salaries', amount: 95000, date: '2024-03-10', paidBy: 'NEFT', vendor: '-', status: 'Paid' },
  { id: 5, description: 'Workshop equipment maintenance', category: 'Maintenance', amount: 12000, date: '2024-03-08', paidBy: 'Cash', vendor: 'Toolmaster Pvt Ltd', status: 'Paid' },
  { id: 6, description: 'Lubricants & oils stock', category: 'Parts & Materials', amount: 15000, date: '2024-03-05', paidBy: 'UPI', vendor: 'Ganesh Lubricants', status: 'Paid' },
]

const categories = ['Parts & Materials', 'Utilities', 'Salaries', 'Maintenance', 'Other']
const categoryColor = { 'Parts & Materials': 'bg-blue-100 text-blue-700', Utilities: 'bg-yellow-100 text-yellow-700', Salaries: 'bg-purple-100 text-purple-700', Maintenance: 'bg-orange-100 text-orange-700', Other: 'bg-gray-100 text-gray-700' }

export default function Expenses() {
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('all')

  const filtered = mockExpenses.filter(e => {
    const q = search.toLowerCase()
    const match = e.description.toLowerCase().includes(q) || e.vendor.toLowerCase().includes(q)
    const cat = catFilter === 'all' || e.category === catFilter
    return match && cat
  })

  const totalExpenses = mockExpenses.reduce((s, e) => s + e.amount, 0)

  return (
    <div className="page-enter">
      <PageHeader
        title="Expenses"
        subtitle="Track business expenses and costs"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> Add Expense</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {[
          { label: 'Total (Month)', value: `₹${(totalExpenses/1000).toFixed(0)}K`, color: 'text-gray-900' },
          { label: 'Parts & Materials', value: '₹88K', color: 'text-blue-600' },
          { label: 'Salaries', value: '₹95K', color: 'text-purple-600' },
          { label: 'Utilities & Other', value: '₹20.5K', color: 'text-orange-600' },
        ].map(s => (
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
            <input type="text" placeholder="Search expenses..." value={search} onChange={e=>setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={15} className="text-gray-400" />
            <select value={catFilter} onChange={e=>setCatFilter(e.target.value)} className="input-field w-44">
              <option value="all">All Categories</option>
              {categories.map(c => <option key={c}>{c}</option>)}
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
              {filtered.map(e => (
                <tr key={e.id} className="table-row">
                  <td className="table-cell">
                    <p className="text-sm font-medium text-gray-800 max-w-[200px] truncate">{e.description}</p>
                    <p className="text-xs text-gray-400">{e.date}</p>
                  </td>
                  <td className="table-cell hidden sm:table-cell">
                    <span className={`badge ${categoryColor[e.category] || 'bg-gray-100 text-gray-700'}`}>{e.category}</span>
                  </td>
                  <td className="table-cell hidden md:table-cell"><p className="text-sm text-gray-600">{e.vendor}</p></td>
                  <td className="table-cell hidden md:table-cell"><p className="text-xs text-gray-500">{e.paidBy}</p></td>
                  <td className="table-cell"><p className="text-sm font-bold text-gray-800">₹{e.amount.toLocaleString('en-IN')}</p></td>
                  <td className="table-cell"><span className={`badge ${e.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>{e.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
