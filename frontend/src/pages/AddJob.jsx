import React, { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { Save, Car, User, Wrench, AlertCircle } from 'lucide-react'

export default function AddJob() {
  const [form, setForm] = useState({
    customerName: '', phone: '', email: '', vehicle: '', regNo: '', kmReading: '',
    service: '', description: '', technician: '', priority: 'Normal', estimatedCost: '', estimatedTime: '',
  })
  const [saved, setSaved] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const technicians = ['Ramesh Kumar', 'Suresh Patil', 'Vijay More', 'Ajay Yadav', 'Mohan Joshi']
  const services = ['Full Service', 'Oil Change', 'Brake Service', 'AC Repair', 'Electrical Work', 'Denting & Painting', 'Tyre Service', 'Wheel Alignment', 'Battery Replacement', 'Other']

  return (
    <div className="page-enter max-w-3xl">
      <PageHeader title="Add New Job Card" subtitle="Create a new service job for a customer" />

      {saved && (
        <div className="mb-5 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-sm text-green-700">
          <AlertCircle size={15} /> Job card created successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Customer Info */}
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><User size={15} className="text-primary-500" />Customer Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Customer Name <span className="text-primary-500">*</span></label>
              <input name="customerName" value={form.customerName} onChange={handleChange} required className="input-field" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Phone Number <span className="text-primary-500">*</span></label>
              <input name="phone" value={form.phone} onChange={handleChange} required className="input-field" placeholder="10-digit mobile" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Email</label>
              <input name="email" value={form.email} onChange={handleChange} type="email" className="input-field" placeholder="customer@email.com" />
            </div>
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><Car size={15} className="text-primary-500" />Vehicle Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Vehicle Model <span className="text-primary-500">*</span></label>
              <input name="vehicle" value={form.vehicle} onChange={handleChange} required className="input-field" placeholder="e.g. Honda City" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Registration No. <span className="text-primary-500">*</span></label>
              <input name="regNo" value={form.regNo} onChange={handleChange} required className="input-field" placeholder="MH01 AB1234" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">KM Reading</label>
              <input name="kmReading" value={form.kmReading} onChange={handleChange} type="number" className="input-field" placeholder="Current odometer" />
            </div>
          </div>
        </div>

        {/* Service Info */}
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><Wrench size={15} className="text-primary-500" />Service Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Service Type <span className="text-primary-500">*</span></label>
              <select name="service" value={form.service} onChange={handleChange} required className="input-field">
                <option value="">Select service</option>
                {services.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Assigned Technician <span className="text-primary-500">*</span></label>
              <select name="technician" value={form.technician} onChange={handleChange} required className="input-field">
                <option value="">Select technician</option>
                {technicians.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange} className="input-field">
                <option>Normal</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Estimated Cost (₹)</label>
              <input name="estimatedCost" value={form.estimatedCost} onChange={handleChange} type="number" className="input-field" placeholder="0.00" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Estimated Time</label>
              <input name="estimatedTime" value={form.estimatedTime} onChange={handleChange} className="input-field" placeholder="e.g. 2-3 hours" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Problem Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="input-field resize-none" placeholder="Describe the issue or service required..." />
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Save size={15} /> Create Job Card
          </button>
          <button type="button" className="btn-secondary">Cancel</button>
        </div>
      </form>
    </div>
  )
}
