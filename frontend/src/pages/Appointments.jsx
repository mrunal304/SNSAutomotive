import React, { useState } from 'react'
import { Plus, Calendar, Clock, Car, User, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAppointments } from '../hooks'

const STATUS_COLOR = { Confirmed: 'badge-success', Pending: 'badge-warning', Cancelled: 'badge-danger' }
const DATE_FILTERS = [
  { val: 'today', label: 'Today' },
  { val: 'tomorrow', label: 'Tomorrow' },
  { val: 'this-week', label: 'This Week' },
]

export default function Appointments() {
  const { data: appointments, loading } = useAppointments()
  const [dateFilter, setDateFilter] = useState('today')

  return (
    <div className="page-enter">
      <PageHeader
        title="Appointments"
        subtitle="Schedule and manage service appointments"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> New Appointment</button>}
      />

      <div className="flex gap-2 mb-5">
        {DATE_FILTERS.map(d => (
          <button key={d.val} onClick={() => setDateFilter(d.val)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${dateFilter === d.val ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            {d.label}
          </button>
        ))}
      </div>

      {loading ? <LoadingSpinner fullPage /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appointments.map(appt => (
            <AppointmentCard key={appt.id} appointment={appt} statusColor={STATUS_COLOR} />
          ))}
          {appointments.length === 0 && (
            <p className="text-sm text-gray-400 col-span-2 text-center py-12">No appointments found</p>
          )}
        </div>
      )}
    </div>
  )
}

function AppointmentCard({ appointment: appt, statusColor }) {
  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-100 flex items-center justify-center flex-shrink-0">
            <Calendar size={13} className="text-primary-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{appt.customer}</p>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={10} />{appt.time} · {appt.date}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`badge ${statusColor[appt.status] || 'badge-info'}`}>{appt.status}</span>
          <button className="p-1 hover:bg-gray-100 rounded-lg"><MoreVertical size={14} className="text-gray-400" /></button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs text-gray-600">
        <div className="flex items-center gap-1.5"><Car size={12} className="text-gray-400" />{appt.vehicle} · {appt.reg_no}</div>
        <div className="flex items-center gap-1.5"><User size={12} className="text-gray-400" />{appt.technician}</div>
        <div className="col-span-2 flex items-center gap-1.5">
          <span className="px-2 py-0.5 bg-gray-100 rounded text-gray-600 text-xs">{appt.service}</span>
        </div>
      </div>
    </div>
  )
}
