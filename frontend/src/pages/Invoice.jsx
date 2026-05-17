import React, { useState } from 'react'
import { Plus, Search, Download, Eye, FileText } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockInvoices = [
  { id: 'INV-0045', jobId: 'JC-0047', customer: 'Sunita Patel', phone: '9823456789', services: 'Oil Change + Wheel Alignment', amount: 3200, paid: 3200, pending: 0, date: '2024-03-14', status: 'Paid' },
  { id: 'INV-0044', jobId: 'JC-0045', customer: 'Priya Mehta', phone: '9845123456', services: 'Battery Replacement', amount: 6500, paid: 0, pending: 6500, date: '2024-03-13', status: 'Pending' },
  { id: 'INV-0043', jobId: 'JC-0043', customer: 'Meena Reddy', phone: '9654321098', services: 'Tyre Rotation + Balancing', amount: 1800, paid: 1800, pending: 0, date: '2024-03-11', status: 'Paid' },
  { id: 'INV-0042', jobId: 'JC-0041', customer: 'Rahul Sharma', phone: '9876543210', services: 'AC Service + Gas Refill', amount: 4500, paid: 2000, pending: 2500, date: '2024-03-08', status: 'Partial' },
  { id: 'INV-0041', jobId: 'JC-0039', customer: 'Anil Kumar', phone: '9712345678', services: 'Full Service + Brake Job', amount: 12000, paid: 0, pending: 12000, date: '2024-03-05', status: 'Pending' },
  { id: 'INV-0040', jobId: 'JC-0038', customer: 'Deepak Singh', phone: '9934567890', services: 'Suspension Overhaul', amount: 22000, paid: 22000, pending: 0, date: '2024-03-01', status: 'Paid' },
]

const statusColor = { Paid: 'badge-success', Pending: 'badge-danger', Partial: 'badge-warning' }

export default function Invoice() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = mockInvoices.filter(inv => {
    const q = search.toLowerCase()
    const match = inv.customer.toLowerCase().includes(q) || inv.id.toLowerCase().includes(q)
    const s = statusFilter === 'all' || inv.status.toLowerCase() === statusFilter
    return match && s
  })

  const totalPending = mockInvoices.reduce((sum, i) => sum + i.pending, 0)
  const totalCollected = mockInvoices.reduce((sum, i) => sum + i.paid, 0)

  return (
    <div className="page-enter">
      <PageHeader
        title="Invoices"
        subtitle="Manage billing and payments"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> New Invoice</button>}
      />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        {[
          { label: 'Total Invoiced', value: `₹${(mockInvoices.reduce((s,i)=>s+i.amount,0)/1000).toFixed(0)}K`, color: 'text-gray-800' },
          { label: 'Collected', value: `₹${(totalCollected/1000).toFixed(0)}K`, color: 'text-green-600' },
          { label: 'Pending', value: `₹${(totalPending/1000).toFixed(0)}K`, color: 'text-primary-600' },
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
            <input type="text" placeholder="Search invoice ID or customer..." value={search} onChange={e=>setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="input-field w-36">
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
              {filtered.map(inv => (
                <tr key={inv.id} className="table-row">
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
                    <p className="text-sm font-semibold text-gray-800">₹{inv.amount.toLocaleString('en-IN')}</p>
                  </td>
                  <td className="table-cell hidden md:table-cell">
                    <p className={`text-sm font-semibold ${inv.pending > 0 ? 'text-primary-600' : 'text-green-600'}`}>
                      {inv.pending > 0 ? `₹${inv.pending.toLocaleString('en-IN')}` : 'Cleared'}
                    </p>
                  </td>
                  <td className="table-cell"><span className={`badge ${statusColor[inv.status]}`}>{inv.status}</span></td>
                  <td className="table-cell">
                    <div className="flex items-center gap-1.5">
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg"><Eye size={14} className="text-gray-500" /></button>
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg"><Download size={14} className="text-gray-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
