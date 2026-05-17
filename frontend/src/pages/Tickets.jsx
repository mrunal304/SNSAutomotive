import React, { useState } from 'react'
import { Plus, Ticket, Clock, AlertCircle, CheckCircle, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockTickets = [
  { id: 'TKT-001', title: 'Customer complaint - delayed service', customer: 'Rahul Sharma', priority: 'High', status: 'Open', date: '2024-03-15', assignedTo: 'Admin', description: 'Customer says his Honda City service is taking longer than promised' },
  { id: 'TKT-002', title: 'Warranty claim on brake pads', customer: 'Anil Kumar', priority: 'Normal', status: 'In Progress', date: '2024-03-14', assignedTo: 'Ramesh Kumar', description: 'Brake pads replaced 3 months ago, claim they are worn out prematurely' },
  { id: 'TKT-003', title: 'Invoice discrepancy - overcharged', customer: 'Priya Mehta', priority: 'High', status: 'Resolved', date: '2024-03-13', assignedTo: 'Admin', description: 'Customer says she was charged for service not performed' },
  { id: 'TKT-004', title: 'AC still not working post repair', customer: 'Deepak Singh', priority: 'Urgent', status: 'Open', date: '2024-03-12', assignedTo: 'Suresh Patil', description: 'AC was repaired 1 week ago, same issue has returned' },
  { id: 'TKT-005', title: 'Appointment rescheduling request', customer: 'Sunita Patel', priority: 'Low', status: 'Resolved', date: '2024-03-10', assignedTo: 'Admin', description: 'Customer wants to move appointment from Friday to Monday' },
]

const priorityColor = { Urgent: 'badge-danger', High: 'badge-warning', Normal: 'badge-info', Low: 'bg-gray-100 text-gray-500' }
const statusColor = { Open: 'badge-danger', 'In Progress': 'badge-warning', Resolved: 'badge-success' }
const StatusIcon = { Open: AlertCircle, 'In Progress': Clock, Resolved: CheckCircle }

export default function Tickets() {
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = mockTickets.filter(t => statusFilter === 'all' || t.status.toLowerCase().replace(' ', '-') === statusFilter)

  return (
    <div className="page-enter">
      <PageHeader
        title="Tickets"
        subtitle="Support & complaint management"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> New Ticket</button>}
      />

      <div className="flex gap-2 mb-5">
        {[{ val: 'all', label: 'All' }, { val: 'open', label: 'Open' }, { val: 'in-progress', label: 'In Progress' }, { val: 'resolved', label: 'Resolved' }].map(s => (
          <button key={s.val} onClick={() => setStatusFilter(s.val)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${statusFilter === s.val ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>{s.label}</button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(t => {
          const Icon = StatusIcon[t.status]
          return (
            <div key={t.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${t.status === 'Open' ? 'bg-red-50' : t.status === 'In Progress' ? 'bg-yellow-50' : 'bg-green-50'}`}>
                  <Icon size={16} className={t.status === 'Open' ? 'text-red-500' : t.status === 'In Progress' ? 'text-yellow-500' : 'text-green-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs font-mono text-gray-400">{t.id}</span>
                    <span className={`badge ${priorityColor[t.priority]}`}>{t.priority}</span>
                    <span className={`badge ${statusColor[t.status]}`}>{t.status}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{t.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{t.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                    <span>{t.customer}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock size={10} />{t.date}</span>
                    <span>·</span>
                    <span>Assigned: {t.assignedTo}</span>
                  </div>
                </div>
                <button className="p-1.5 hover:bg-gray-100 rounded-lg flex-shrink-0"><MoreVertical size={14} className="text-gray-400" /></button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
