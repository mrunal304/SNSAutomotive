import React, { useState } from 'react'
import { Plus, Star, Phone, Wrench, CheckCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockTechnicians = [
  { id: 1, name: 'Ramesh Kumar', phone: '9876501234', specialization: 'Engine & AC', experience: '8 years', activeJobs: 2, completedJobs: 156, rating: 4.8, status: 'Available', avatar: 'R' },
  { id: 2, name: 'Suresh Patil', phone: '9845678901', specialization: 'Electrical & Suspension', experience: '6 years', activeJobs: 1, completedJobs: 124, rating: 4.6, status: 'Busy', avatar: 'S' },
  { id: 3, name: 'Vijay More', phone: '9712309876', specialization: 'Brakes & Tyres', experience: '5 years', activeJobs: 1, completedJobs: 98, rating: 4.5, status: 'Busy', avatar: 'V' },
  { id: 4, name: 'Ajay Yadav', phone: '9823456012', specialization: 'Denting & Painting', experience: '10 years', activeJobs: 1, completedJobs: 203, rating: 4.9, status: 'Busy', avatar: 'A' },
  { id: 5, name: 'Mohan Joshi', phone: '9934509876', specialization: 'General Service', experience: '4 years', activeJobs: 0, completedJobs: 67, rating: 4.3, status: 'Available', avatar: 'M' },
  { id: 6, name: 'Kishore Nair', phone: '9654312345', specialization: 'Transmission & Clutch', experience: '7 years', activeJobs: 0, completedJobs: 142, rating: 4.7, status: 'Off Duty', avatar: 'K' },
]

const statusColor = { Available: 'badge-success', Busy: 'badge-warning', 'Off Duty': 'bg-gray-100 text-gray-500' }

export default function Technicians() {
  const [view, setView] = useState('grid')

  return (
    <div className="page-enter">
      <PageHeader
        title="Technicians"
        subtitle={`${mockTechnicians.length} technicians on staff`}
        actions={
          <button className="btn-primary flex items-center gap-2"><Plus size={15} /> Add Technician</button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockTechnicians.map(tech => (
          <div key={tech.id} className="card hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center text-lg font-bold">
                  {tech.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{tech.name}</p>
                  <p className="text-xs text-gray-400">{tech.experience}</p>
                </div>
              </div>
              <span className={`badge ${statusColor[tech.status]}`}>{tech.status}</span>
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
                <p className="text-sm font-bold text-gray-800">{tech.activeJobs}</p>
                <p className="text-xs text-gray-400">Active</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-0.5">
                  <CheckCircle size={11} className="text-green-500" />
                  <span className="text-sm font-bold text-gray-800">{tech.completedJobs}</span>
                </div>
                <p className="text-xs text-gray-400">Done</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
