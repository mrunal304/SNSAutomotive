import React, { useState } from 'react'
import { Plus, Search, Download, Eye } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useInvoices } from '../hooks'

const STATUS_COLOR = { Paid: 'badge-success', Pending: 'badge-danger', Partial: 'badge-warning' }

export default function Invoice() {
  const { data: invoices, loading } = useInvoices()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = invoices.filter(inv => {
    const q = search.toLowerCase()
    const match = (inv.customer || '').toLowerCase().includes(q) || inv.id.toLowerCase().includes(q)
    const s = statusFilter === 'all' || inv.status.toLowerCase() === statusFilter
    return match && s
  })

  const totalAmount = invoices.reduce((s, i) => s + (i.amount || 0), 0)
  const totalCollected = invoices.reduce((s, i) => s + (i.paid || 0), 0)
  const totalPending = invoices.reduce((s, i) => s + (i.pending || 0), 0)

  return (
    <div className="page-enter">
      <PageHeader
        title="Invoices"
        subtitle="Manage billing and payments"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> New Invoice</button>}
      />

      {loading ? <LoadingSpinner fullPage /> : (
        <>
          <div className="grid grid-cols-3 gap-4 mb-5">
            {[
              { label: 'Total Invoiced', value: `₹${(totalAmount / 1000).toFixed(0)}K`, color: 'text-gray-800' },
              { label: 'Collected', value: `₹${(totalCollected / 1000).toFixed(0)}K`, color: 'text-green-600' },
              { label: 'Pending', value: `₹${(totalPending / 1000).toFixed(0)}K`, color: 'text-primary-600' },
            ].map(s => (
              <div key={s.label} className="card text-center">
                <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-gray-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="card mb-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search invoice ID or customer..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
              </div>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field w-36">
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="partial">Partial</option>
              </select>
            </div>
          </div>

          <div className="card p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="table-header">Invoice ID</th>
                    <th className="table-header">Customer</th>
                    <th className="table-header hidden sm:table-cell">Services</th>
                    <th className="table-header hidden md:table-cell">Amount</th>
                    <th className="table-header hidden md:table-cell">Pending</th>
                    <th className="table-header">Status</th>
                    <th className="table-header">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} className="text-center py-12 text-sm text-gray-400">No invoices found</td></tr>
                  ) : filtered.map(inv => (
                    <InvoiceRow key={inv.id} invoice={inv} statusColor={STATUS_COLOR} />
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

function InvoiceRow({ invoice: inv, statusColor }) {
  return (
    <tr className="table-row">
      <td className="table-cell">
        <p className="text-sm font-mono font-semibold text-primary-600">{inv.id}</p>
        <p className="text-xs text-gray-400">{inv.date}</p>
      </td>
      <td className="table-cell">
        <p className="text-sm font-medium text-gray-800">{inv.customer}</p>
        <p className="text-xs text-gray-400">{inv.phone}</p>
      </td>
      <td className="table-cell hidden sm:table-cell">
        <p className="text-xs text-gray-600 max-w-[150px] truncate">{inv.services}</p>
      </td>
      <td className="table-cell hidden md:table-cell">
        <p className="text-sm font-semibold text-gray-800">₹{(inv.amount || 0).toLocaleString('en-IN')}</p>
      </td>
      <td className="table-cell hidden md:table-cell">
        <p className={`text-sm font-semibold ${(inv.pending || 0) > 0 ? 'text-primary-600' : 'text-green-600'}`}>
          {(inv.pending || 0) > 0 ? `₹${inv.pending.toLocaleString('en-IN')}` : 'Cleared'}
        </p>
      </td>
      <td className="table-cell"><span className={`badge ${statusColor[inv.status] || 'badge-info'}`}>{inv.status}</span></td>
      <td className="table-cell">
        <div className="flex items-center gap-1.5">
          <button className="p-1.5 hover:bg-gray-100 rounded-lg"><Eye size={14} className="text-gray-500" /></button>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg"><Download size={14} className="text-gray-500" /></button>
        </div>
      </td>
    </tr>
  )
}
