import React, { useState } from 'react'
import { Plus, Search, MessageSquare, Phone, Clock, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockInquiries = [
  { id: 'INQ-001', name: 'Rajesh Verma', phone: '9876500001', vehicle: 'Honda Amaze', query: 'Interested in full service package, want to know pricing for Honda Amaze 2020', date: '2024-03-15 10:30', status: 'New', followUp: null },
  { id: 'INQ-002', name: 'Kavitha Nair', phone: '9845600002', vehicle: 'Toyota Innova', query: 'AC not cooling properly, need diagnosis and repair quote', date: '2024-03-15 09:15', status: 'Contacted', followUp: '2024-03-16' },
  { id: 'INQ-003', name: 'Suresh Rajan', phone: '9712700003', vehicle: 'Maruti Baleno', query: 'Looking for periodic service - 30,000 km service', date: '2024-03-14 04:45', status: 'Converted', followUp: null },
  { id: 'INQ-004', name: 'Preeti Shah', phone: '9823800004', vehicle: 'Hyundai i20', query: 'Strange noise from engine, vibration at high speeds', date: '2024-03-14 02:20', status: 'New', followUp: null },
  { id: 'INQ-005', name: 'Anand Pillai', phone: '9934900005', vehicle: 'Kia Sonet', query: 'Denting and painting estimate for rear bumper damage', date: '2024-03-13 11:00', status: 'Closed', followUp: null },
]

const statusColor = { New: 'badge-info', Contacted: 'badge-warning', Converted: 'badge-success', Closed: 'bg-gray-100 text-gray-500' }

export default function Inquiry() {
  const [search, setSearch] = useState('')

  return (
    <div className="page-enter">
      <PageHeader
        title="Inquiry"
        subtitle="Track and manage customer inquiries"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> Add Inquiry</button>}
      />

      <div className="card mb-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search inquiries..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
        </div>
      </div>

      <div className="space-y-3">
        {mockInquiries.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || i.id.includes(search)).map(inq => (
          <div key={inq.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={15} className="text-blue-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-gray-900">{inq.name}</p>
                    <span className="text-xs font-mono text-gray-400">{inq.id}</span>
                    <span className={`badge ${statusColor[inq.status]}`}>{inq.status}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Phone size={10} />{inq.phone}</span>
                    <span>{inq.vehicle}</span>
                    <span className="flex items-center gap-1"><Clock size={10} />{inq.date}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">{inq.query}</p>
                </div>
              </div>
              <button className="ml-2 p-1.5 hover:bg-gray-100 rounded-lg flex-shrink-0"><MoreVertical size={14} className="text-gray-400" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
