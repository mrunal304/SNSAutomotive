import React, { useState } from 'react'
import { Plus, Clock, AlertCircle, CheckCircle, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useTickets } from '../hooks'

const PRIORITY_COLOR = { Urgent: 'badge-danger', High: 'badge-warning', Normal: 'badge-info', Low: 'bg-gray-100 text-gray-500' }
const STATUS_COLOR = { Open: 'badge-danger', 'In Progress': 'badge-warning', Resolved: 'badge-success' }
const STATUS_ICON = { Open: AlertCircle, 'In Progress': Clock, Resolved: CheckCircle }
const STATUS_BG = { Open: 'bg-red-50', 'In Progress': 'bg-yellow-50', Resolved: 'bg-green-50' }
const STATUS_ICON_COLOR = { Open: 'text-red-500', 'In Progress': 'text-yellow-500', Resolved: 'text-green-500' }

const STATUS_TABS = [
  { val: 'all', label: 'All' },
  { val: 'open', label: 'Open' },
  { val: 'in-progress', label: 'In Progress' },
  { val: 'resolved', label: 'Resolved' },
]

export default function Tickets() {
  const { data: tickets, loading } = useTickets()
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = tickets.filter(t => statusFilter === 'all' || t.status.toLowerCase().replace(' ', '-') === statusFilter)

  return (
    <div className="page-enter">
      <PageHeader
        title="Tickets"
        subtitle="Support & complaint management"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> New Ticket</button>}
      />
      <div className="flex gap-2 mb-5">
        {STATUS_TABS.map(s => (
          <button key={s.val} onClick={() => setStatusFilter(s.val)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${statusFilter === s.val ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>{s.label}</button>
        ))}
      </div>
      {loading ? <LoadingSpinner fullPage /> : (
        <div className="space-y-3">
          {filtered.map(t => <TicketCard key={t.id} ticket={t} priorityColor={PRIORITY_COLOR} statusColor={STATUS_COLOR} statusIcon={STATUS_ICON} statusBg={STATUS_BG} statusIconColor={STATUS_ICON_COLOR} />)}
          {filtered.length === 0 && <p className="text-sm text-gray-400 text-center py-12">No tickets found</p>}
        </div>
      )}
    </div>
  )
}

function TicketCard({ ticket: t, priorityColor, statusColor, statusIcon, statusBg, statusIconColor }) {
  const Icon = statusIcon[t.status] || Clock
  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${statusBg[t.status] || 'bg-gray-50'}`}>
          <Icon size={16} className={statusIconColor[t.status] || 'text-gray-400'} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs font-mono text-gray-400">{t.id}</span>
            <span className={`badge ${priorityColor[t.priority] || 'badge-info'}`}>{t.priority}</span>
            <span className={`badge ${statusColor[t.status] || 'badge-info'}`}>{t.status}</span>
          </div>
          <p className="text-sm font-semibold text-gray-900">{t.title}</p>
          <p className="text-xs text-gray-500 mt-0.5">{t.description}</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
            <span>{t.customer}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><Clock size={10} />{t.date}</span>
            <span>·</span>
            <span>Assigned: {t.assigned_to}</span>
          </div>
        </div>
        <button className="p-1.5 hover:bg-gray-100 rounded-lg flex-shrink-0"><MoreVertical size={14} className="text-gray-400" /></button>
      </div>
    </div>
  )
}
