import React, { useState } from 'react'
import { Plus, Edit2, Trash2, BookOpen } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const masterData = {
  services: ['Full Service', 'Oil Change', 'Brake Service', 'AC Repair', 'Electrical Work', 'Denting & Painting', 'Tyre Service', 'Wheel Alignment', 'Battery Replacement', 'Suspension Work'],
  vehicles: ['Honda City', 'Maruti Swift', 'Toyota Fortuner', 'Hyundai Creta', 'Ford Endeavour', 'Tata Nexon', 'Mahindra XUV500', 'Kia Seltos', 'BMW X1', 'Mercedes C-Class'],
  serviceItems: ['Engine Oil (5W30)', 'Oil Filter', 'Air Filter', 'Cabin Filter', 'Spark Plug Set', 'Brake Pads (Front)', 'Brake Pads (Rear)', 'AC Gas Refill', 'Coolant', 'Brake Fluid'],
  paymentModes: ['Cash', 'UPI / GPay', 'Credit Card', 'Debit Card', 'Net Banking', 'Cheque', 'NEFT/RTGS'],
}

export default function Masters() {
  const [activeTab, setActiveTab] = useState('services')
  const tabs = [{ key: 'services', label: 'Services' }, { key: 'vehicles', label: 'Vehicle Models' }, { key: 'serviceItems', label: 'Service Items' }, { key: 'paymentModes', label: 'Payment Modes' }]

  return (
    <div className="page-enter">
      <PageHeader title="Masters" subtitle="Manage master data and lookup tables" />

      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${activeTab === t.key ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>{t.label}</button>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">{tabs.find(t=>t.key===activeTab)?.label}</h3>
          <button className="btn-primary text-xs flex items-center gap-1.5"><Plus size={13} /> Add Item</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {masterData[activeTab].map((item, i) => (
            <div key={i} className="flex items-center justify-between px-3 py-2.5 bg-gray-50 rounded-lg border border-gray-100 group">
              <div className="flex items-center gap-2">
                <BookOpen size={13} className="text-gray-400" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 hover:bg-white rounded"><Edit2 size={12} className="text-gray-400" /></button>
                <button className="p-1 hover:bg-white rounded"><Trash2 size={12} className="text-red-400" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
