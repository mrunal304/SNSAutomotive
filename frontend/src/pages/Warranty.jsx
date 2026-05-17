import React, { useState } from 'react'
import { Plus, Shield, Search, Clock, CheckCircle, XCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockWarranties = [
  { id: 'WC-001', customer: 'Rahul Sharma', vehicle: 'Honda City · MH01AB1234', service: 'Brake Pad Replacement', technicianName: 'Ramesh Kumar', serviceDate: '2023-12-15', expiryDate: '2024-12-15', status: 'Active', claimStatus: null },
  { id: 'WC-002', customer: 'Anil Kumar', vehicle: 'Toyota Fortuner · MH03EF9012', service: 'Engine Overhaul', technicianName: 'Vijay More', serviceDate: '2024-01-10', expiryDate: '2025-01-10', status: 'Active', claimStatus: 'Claim Filed' },
  { id: 'WC-003', customer: 'Sunita Patel', vehicle: 'Hyundai Creta · MH04GH3456', service: 'AC Compressor Replacement', technicianName: 'Suresh Patil', serviceDate: '2023-06-20', expiryDate: '2024-06-20', status: 'Expired', claimStatus: null },
  { id: 'WC-004', customer: 'Deepak Singh', vehicle: 'Ford Endeavour · MH05IJ7890', service: 'Suspension Overhaul', technicianName: 'Ramesh Kumar', serviceDate: '2024-02-28', expiryDate: '2025-02-28', status: 'Active', claimStatus: null },
  { id: 'WC-005', customer: 'Priya Mehta', vehicle: 'Maruti Swift · MH02CD5678', service: 'Battery Replacement', technicianName: 'Suresh Patil', serviceDate: '2024-03-10', expiryDate: '2025-03-10', status: 'Active', claimStatus: null },
]

const statusColor = { Active: 'badge-success', Expired: 'bg-gray-100 text-gray-500' }

export default function Warranty() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = mockWarranties.filter(w => {
    const q = search.toLowerCase()
    const match = w.customer.toLowerCase().includes(q) || w.id.toLowerCase().includes(q)
    const s = statusFilter === 'all' || w.status.toLowerCase() === statusFilter
    return match && s
  })

  return (
    <div className="page-enter">
      <PageHeader
        title="Warranty"
        subtitle="Track service warranties and claims"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> Add Warranty</button>}
      />

      <div className="grid grid-cols-3 gap-4 mb-5">
        {[
          { label: 'Active Warranties', value: mockWarranties.filter(w=>w.status==='Active').length, icon: CheckCircle, color: 'text-green-500' },
          { label: 'Expired', value: mockWarranties.filter(w=>w.status==='Expired').length, icon: XCircle, color: 'text-gray-400' },
          { label: 'Claims Filed', value: mockWarranties.filter(w=>w.claimStatus).length, icon: Shield, color: 'text-primary-500' },
        ].map(s => {
          const Icon = s.icon
          return (
            <div key={s.label} className="card flex items-center gap-3">
              <Icon size={20} className={s.color} />
              <div>
                <p className="text-xl font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-400">{s.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="card mb-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by ID or customer..." value={search} onChange={e=>setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="input-field w-36">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map(w => (
          <div key={w.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${w.status === 'Active' ? 'bg-green-50' : 'bg-gray-100'}`}>
                <Shield size={16} className={w.status === 'Active' ? 'text-green-500' : 'text-gray-400'} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold text-gray-900">{w.customer}</p>
                  <span className="text-xs font-mono text-gray-400">{w.id}</span>
                  <span className={`badge ${statusColor[w.status]}`}>{w.status}</span>
                  {w.claimStatus && <span className="badge badge-warning">{w.claimStatus}</span>}
                </div>
                <p className="text-xs text-gray-600 mt-0.5">{w.vehicle}</p>
                <p className="text-xs font-medium text-gray-700 mt-1">{w.service}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={10} />Service: {w.serviceDate}</span>
                  <span className="flex items-center gap-1"><Clock size={10} />Expiry: {w.expiryDate}</span>
                  <span>Tech: {w.technicianName}</span>
                </div>
              </div>
              {w.status === 'Active' && !w.claimStatus && (
                <button className="btn-secondary text-xs py-1 flex-shrink-0">File Claim</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
