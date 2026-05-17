import React, { useState } from 'react'
import { Plus, Calendar, Clock, Car, User, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockAppointments = [
  { id: 1, customer: 'Vikram Nair', phone: '9876501111', vehicle: 'Skoda Octavia', regNo: 'KA01 MN2345', service: 'Full Service', date: '2024-03-17', time: '09:00 AM', technician: 'Ramesh Kumar', status: 'Confirmed' },
  { id: 2, customer: 'Sonal Gupta', phone: '9845112222', vehicle: 'Honda Jazz', regNo: 'MH02 PQ6789', service: 'AC Repair', date: '2024-03-17', time: '11:00 AM', technician: 'Suresh Patil', status: 'Confirmed' },
  { id: 3, customer: 'Arjun Verma', phone: '9712233333', vehicle: 'Renault Duster', regNo: 'TN03 RS0123', service: 'Denting & Painting', date: '2024-03-17', time: '02:00 PM', technician: 'Ajay Yadav', status: 'Pending' },
  { id: 4, customer: 'Kavya Iyer', phone: '9823344444', vehicle: 'Mahindra XUV500', regNo: 'AP04 UV4567', service: 'Wheel Alignment', date: '2024-03-17', time: '04:30 PM', technician: 'Vijay More', status: 'Confirmed' },
  { id: 5, customer: 'Ravi Pillai', phone: '9934455555', vehicle: 'Kia Seltos', regNo: 'KL05 WX7890', service: 'Oil Change + Filter', date: '2024-03-18', time: '10:00 AM', technician: 'Mohan Joshi', status: 'Pending' },
  { id: 6, customer: 'Nisha Kapoor', phone: '9654466666', vehicle: 'BMW X1', regNo: 'MH06 YZ1234', service: 'Pre-purchase Inspection', date: '2024-03-18', time: '12:00 PM', technician: 'Ramesh Kumar', status: 'Cancelled' },
]

const statusColor = { Confirmed: 'badge-success', Pending: 'badge-warning', Cancelled: 'badge-danger' }

export default function Appointments() {
  const [dateFilter, setDateFilter] = useState('today')

  return (
    <div className="page-enter">
      <PageHeader
        title="Appointments"
        subtitle="Schedule and manage service appointments"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> New Appointment</button>}
      />

      <div className="flex gap-2 mb-5">
        {['today', 'tomorrow', 'this-week'].map(d => (
          <button key={d} onClick={() => setDateFilter(d)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${dateFilter === d ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            {d.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockAppointments.map(appt => (
          <div key={appt.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-100 flex flex-col items-center justify-center flex-shrink-0">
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
                <span className={`badge ${statusColor[appt.status]}`}>{appt.status}</span>
                <button className="p-1 hover:bg-gray-100 rounded-lg"><MoreVertical size={14} className="text-gray-400" /></button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs text-gray-600">
              <div className="flex items-center gap-1.5"><Car size={12} className="text-gray-400" />{appt.vehicle} · {appt.regNo}</div>
              <div className="flex items-center gap-1.5"><User size={12} className="text-gray-400" />{appt.technician}</div>
              <div className="col-span-2 flex items-center gap-1.5"><span className="px-2 py-0.5 bg-gray-100 rounded text-gray-600 text-xs">{appt.service}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
