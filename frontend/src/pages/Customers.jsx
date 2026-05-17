import React, { useState } from 'react'
import { Plus, Search, Filter, Phone, Car, FileText, MoreVertical, Mail } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'
import { useCustomers } from '../hooks'

export default function Customers() {
  const { data: customers, loading, refetch, createCustomer } = useCustomers()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = customers.filter(c => {
    const q = search.toLowerCase()
    const matchSearch = c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.vehicle.toLowerCase().includes(q) || (c.reg_no || '').toLowerCase().includes(q)
    const matchStatus = statusFilter === 'all' || c.status.toLowerCase() === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div className="page-enter">
      <PageHeader
        title="Customers"
        subtitle={`${customers.length} total customers`}
        actions={
          <button className="btn-primary flex items-center gap-2">
            <Plus size={15} /> Add Customer
          </button>
        }
      />

      <div className="card mb-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by name, phone, vehicle, reg no..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={15} className="text-gray-400" />
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field w-36">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        {loading ? <LoadingSpinner fullPage /> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Customer</th>
                  <th className="table-header hidden sm:table-cell">Vehicle</th>
                  <th className="table-header hidden md:table-cell">Total Spend</th>
                  <th className="table-header hidden lg:table-cell">Last Visit</th>
                  <th className="table-header">Status</th>
                  <th className="table-header">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6}><EmptyState title="No customers found" subtitle="Try adjusting your search or filters" icon={Filter} /></td></tr>
                ) : filtered.map(c => (
                  <CustomerRow key={c.id} customer={c} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function CustomerRow({ customer: c }) {
  return (
    <tr className="table-row">
      <td className="table-cell">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
            {c.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">{c.name}</p>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Phone size={10} />{c.phone}
            </div>
          </div>
        </div>
      </td>
      <td className="table-cell hidden sm:table-cell">
        <p className="text-sm text-gray-700">{c.vehicle}</p>
        <p className="text-xs text-gray-400 flex items-center gap-1"><Car size={10} />{c.reg_no}</p>
      </td>
      <td className="table-cell hidden md:table-cell">
        <p className="text-sm font-semibold text-gray-800">₹{(c.total_spend || 0).toLocaleString('en-IN')}</p>
        <p className="text-xs text-gray-400">{c.total_jobs} jobs</p>
      </td>
      <td className="table-cell hidden lg:table-cell">
        <p className="text-xs text-gray-600">{c.last_visit}</p>
      </td>
      <td className="table-cell">
        <span className={`badge ${c.status === 'Active' ? 'badge-success' : 'bg-gray-100 text-gray-500'}`}>{c.status}</span>
      </td>
      <td className="table-cell">
        <div className="flex items-center gap-1.5">
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors" title="View Invoices"><FileText size={14} className="text-gray-500" /></button>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors" title="Contact"><Mail size={14} className="text-gray-500" /></button>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><MoreVertical size={14} className="text-gray-500" /></button>
        </div>
      </td>
    </tr>
  )
}
