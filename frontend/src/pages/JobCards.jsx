import React, { useState } from 'react'
import { Plus, Search, Filter, Wrench, Car, User, Clock, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Link } from 'react-router-dom'

const mockJobCards = [
  { id: 'JC-0048', customer: 'Rahul Sharma', phone: '9876543210', vehicle: 'Honda City', regNo: 'MH01 AB1234', service: 'Full Service + AC Repair', technician: 'Ramesh Kumar', status: 'In Progress', date: '2024-03-15', estimate: 8500, priority: 'High' },
  { id: 'JC-0047', customer: 'Sunita Patel', phone: '9823456789', vehicle: 'Hyundai Creta', regNo: 'MH04 GH3456', service: 'Oil Change + Wheel Alignment', technician: 'Suresh Patil', status: 'Completed', date: '2024-03-14', estimate: 3200, priority: 'Normal' },
  { id: 'JC-0046', customer: 'Anil Kumar', phone: '9712345678', vehicle: 'Toyota Fortuner', regNo: 'MH03 EF9012', service: 'Brake Pad Replacement', technician: 'Vijay More', status: 'Waiting', date: '2024-03-14', estimate: 4500, priority: 'Urgent' },
  { id: 'JC-0045', customer: 'Priya Mehta', phone: '9845123456', vehicle: 'Maruti Swift', regNo: 'MH02 CD5678', service: 'Battery Replacement', technician: 'Ramesh Kumar', status: 'Completed', date: '2024-03-13', estimate: 6500, priority: 'Normal' },
  { id: 'JC-0044', customer: 'Deepak Singh', phone: '9934567890', vehicle: 'Ford Endeavour', regNo: 'MH05 IJ7890', service: 'Denting & Painting', technician: 'Ajay Yadav', status: 'In Progress', date: '2024-03-12', estimate: 18000, priority: 'Normal' },
  { id: 'JC-0043', customer: 'Meena Reddy', phone: '9654321098', vehicle: 'Tata Nexon', regNo: 'TN01 KL1234', service: 'Tyre Rotation + Balancing', technician: 'Suresh Patil', status: 'Completed', date: '2024-03-11', estimate: 1800, priority: 'Normal' },
]

const statusColor = { 'In Progress': 'badge-info', 'Completed': 'badge-success', 'Waiting': 'badge-warning', 'Cancelled': 'badge-danger' }
const priorityColor = { 'Urgent': 'badge-danger', 'High': 'badge-warning', 'Normal': 'badge-info' }

export default function JobCards() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = mockJobCards.filter(j => {
    const q = search.toLowerCase()
    const match = j.customer.toLowerCase().includes(q) || j.id.toLowerCase().includes(q) || j.vehicle.toLowerCase().includes(q) || j.regNo.toLowerCase().includes(q)
    const s = statusFilter === 'all' || j.status.toLowerCase().replace(' ', '-') === statusFilter
    return match && s
  })

  return (
    <div className="page-enter">
      <PageHeader
        title="Job Cards"
        subtitle={`${mockJobCards.length} total job cards`}
        actions={
          <Link to="/add-job" className="btn-primary flex items-center gap-2">
            <Plus size={15} /> New Job Card
          </Link>
        }
      />

      {/* Summary chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {[{ label: 'All', val: 'all', count: mockJobCards.length }, { label: 'In Progress', val: 'in-progress', count: 2 }, { label: 'Waiting', val: 'waiting', count: 1 }, { label: 'Completed', val: 'completed', count: 3 }].map(s => (
          <button key={s.val} onClick={() => setStatusFilter(s.val)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${statusFilter === s.val ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            {s.label} ({s.count})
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
              {filtered.map(j => (
                <tr key={j.id} className="table-row">
                  <td className="table-cell">
                    <p className="text-sm font-mono font-semibold text-primary-600">{j.id}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} />{j.date}</p>
                  </td>
                  <td className="table-cell">
                    <p className="text-sm font-medium text-gray-800">{j.customer}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1"><Car size={10} />{j.regNo}</p>
                  </td>
                  <td className="table-cell hidden sm:table-cell">
                    <p className="text-sm text-gray-700 max-w-[160px] truncate">{j.service}</p>
                  </td>
                  <td className="table-cell hidden md:table-cell">
                    <p className="text-xs text-gray-600 flex items-center gap-1"><User size={10} />{j.technician}</p>
                  </td>
                  <td className="table-cell hidden lg:table-cell">
                    <p className="text-sm font-semibold text-gray-800">₹{j.estimate.toLocaleString('en-IN')}</p>
                  </td>
                  <td className="table-cell"><span className={`badge ${priorityColor[j.priority]}`}>{j.priority}</span></td>
                  <td className="table-cell"><span className={`badge ${statusColor[j.status]}`}>{j.status}</span></td>
                  <td className="table-cell"><button className="p-1.5 hover:bg-gray-100 rounded-lg"><MoreVertical size={14} className="text-gray-400" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
