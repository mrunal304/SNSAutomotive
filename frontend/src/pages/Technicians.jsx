import React from 'react'
import { Plus, Star, Phone, Wrench, CheckCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useTechnicians } from '../hooks'

const STATUS_COLOR = { Available: 'badge-success', Busy: 'badge-warning', 'Off Duty': 'bg-gray-100 text-gray-500' }

export default function Technicians() {
  const { data: technicians, loading } = useTechnicians()

  return (
    <div className="page-enter">
      <PageHeader
        title="Technicians"
        subtitle={`${technicians.length} technicians on staff`}
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> Add Technician</button>}
      />
      {loading ? <LoadingSpinner fullPage /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {technicians.map(tech => (
            <TechnicianCard key={tech.id} technician={tech} statusColor={STATUS_COLOR} />
          ))}
        </div>
      )}
    </div>
  )
}

function TechnicianCard({ technician: tech, statusColor }) {
  return (
    <div className="card hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center text-lg font-bold">
            {tech.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{tech.name}</p>
            <p className="text-xs text-gray-400">{tech.experience}</p>
          </div>
        </div>
        <span className={`badge ${statusColor[tech.status] || 'badge-info'}`}>{tech.status}</span>
      </div>
      <div className="flex items-center gap-1 mb-3">
        <Wrench size={12} className="text-gray-400" />
        <span className="text-xs text-gray-600">{tech.specialization}</span>
      </div>
      <div className="flex items-center gap-1 mb-4">
        <Phone size={12} className="text-gray-400" />
        <span className="text-xs text-gray-600">{tech.phone}</span>
      </div>
      <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-100">
        <div className="text-center">
          <div className="flex items-center justify-center gap-0.5">
            <Star size={11} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-bold text-gray-800">{tech.rating}</span>
          </div>
          <p className="text-xs text-gray-400">Rating</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-gray-800">{tech.active_jobs}</p>
          <p className="text-xs text-gray-400">Active</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-0.5">
            <CheckCircle size={11} className="text-green-500" />
            <span className="text-sm font-bold text-gray-800">{tech.completed_jobs}</span>
          </div>
          <p className="text-xs text-gray-400">Done</p>
        </div>
      </div>
    </div>
  )
}
