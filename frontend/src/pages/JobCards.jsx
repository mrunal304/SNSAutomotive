import React, { useState } from 'react'
import { Plus, Search, Wrench, Car, User, Clock, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useJobCards } from '../hooks'
import { Link } from 'react-router-dom'

const STATUS_COLOR = { 'In Progress': 'badge-info', 'Completed': 'badge-success', 'Waiting': 'badge-warning', 'Cancelled': 'badge-danger' }
const PRIORITY_COLOR = { 'Urgent': 'badge-danger', 'High': 'badge-warning', 'Normal': 'badge-info' }

const STATUS_TABS = [
  { label: 'All', val: 'all' },
  { label: 'In Progress', val: 'in-progress' },
  { label: 'Waiting', val: 'waiting' },
  { label: 'Completed', val: 'completed' },
]

export default function JobCards() {
  const { data: jobCards, loading } = useJobCards()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = jobCards.filter(j => {
    const q = search.toLowerCase()
    const match = j.customer.toLowerCase().includes(q) || j.id.toLowerCase().includes(q) || j.vehicle.toLowerCase().includes(q) || (j.reg_no || '').toLowerCase().includes(q)
    const s = statusFilter === 'all' || j.status.toLowerCase().replace(' ', '-') === statusFilter
    return match && s
  })

  const countByStatus = (val) => val === 'all' ? jobCards.length : jobCards.filter(j => j.status.toLowerCase().replace(' ', '-') === val).length

  return (
    <div className="page-enter">
      <PageHeader
        title="Job Cards"
        subtitle={`${jobCards.length} total job cards`}
        actions={
          <Link to="/add-job" className="btn-primary flex items-center gap-2">
            <Plus size={15} /> New Job Card
          </Link>
        }
      />

      <div className="flex flex-wrap gap-2 mb-5">
        {STATUS_TABS.map(s => (
          <button key={s.val} onClick={() => setStatusFilter(s.val)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${statusFilter === s.val ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            {s.label} ({countByStatus(s.val)})
          </button>
        ))}
      </div>

      <div className="card mb-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search job ID, customer, vehicle..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        {loading ? <LoadingSpinner fullPage /> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Job ID</th>
                  <th className="table-header">Customer</th>
                  <th className="table-header hidden sm:table-cell">Service</th>
                  <th className="table-header hidden md:table-cell">Technician</th>
                  <th className="table-header hidden lg:table-cell">Estimate</th>
                  <th className="table-header">Priority</th>
                  <th className="table-header">Status</th>
                  <th className="table-header"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={8} className="text-center py-12 text-sm text-gray-400">No job cards found</td></tr>
                ) : filtered.map(j => (
                  <JobCardRow key={j.id} job={j} statusColor={STATUS_COLOR} priorityColor={PRIORITY_COLOR} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function JobCardRow({ job: j, statusColor, priorityColor }) {
  return (
    <tr className="table-row">
      <td className="table-cell">
        <p className="text-sm font-mono font-semibold text-primary-600">{j.id}</p>
        <p className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} />{j.date}</p>
      </td>
      <td className="table-cell">
        <p className="text-sm font-medium text-gray-800">{j.customer}</p>
        <p className="text-xs text-gray-400 flex items-center gap-1"><Car size={10} />{j.reg_no}</p>
      </td>
      <td className="table-cell hidden sm:table-cell">
        <p className="text-sm text-gray-700 max-w-[160px] truncate">{j.service}</p>
      </td>
      <td className="table-cell hidden md:table-cell">
        <p className="text-xs text-gray-600 flex items-center gap-1"><User size={10} />{j.technician}</p>
      </td>
      <td className="table-cell hidden lg:table-cell">
        <p className="text-sm font-semibold text-gray-800">₹{(j.estimate || 0).toLocaleString('en-IN')}</p>
      </td>
      <td className="table-cell"><span className={`badge ${priorityColor[j.priority] || 'badge-info'}`}>{j.priority}</span></td>
      <td className="table-cell"><span className={`badge ${statusColor[j.status] || 'badge-info'}`}>{j.status}</span></td>
      <td className="table-cell"><button className="p-1.5 hover:bg-gray-100 rounded-lg"><MoreVertical size={14} className="text-gray-400" /></button></td>
    </tr>
  )
}
