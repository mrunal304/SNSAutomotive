import React, { useState } from 'react'
import { Plus, Search, Truck, Phone, Mail, Star, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockVendors = [
  { id: 1, name: 'Shree Auto Parts', contact: 'Ramesh Gupta', phone: '9876511111', email: 'shree@autoparts.com', category: 'Spare Parts', paymentTerms: 'Net 30', outstandingAmount: 45000, rating: 4.5, status: 'Active' },
  { id: 2, name: 'Mumbai Tyres Hub', contact: 'Suresh Shah', phone: '9845622222', email: 'info@mumbaitures.com', category: 'Tyres & Wheels', paymentTerms: 'Immediate', outstandingAmount: 18000, rating: 4.8, status: 'Active' },
  { id: 3, name: 'Ganesh Lubricants', contact: 'Ganesh Patil', phone: '9712733333', email: 'ganesh@lubes.com', category: 'Lubricants & Fluids', paymentTerms: 'Net 15', outstandingAmount: 9200, rating: 4.2, status: 'Active' },
  { id: 4, name: 'Omega Auto Electronics', contact: 'Vijay Mehta', phone: '9823844444', email: 'omega@electronics.com', category: 'Electrical Parts', paymentTerms: 'Net 30', outstandingAmount: 0, rating: 4.6, status: 'Inactive' },
]

export default function VendorManagement() {
  const [search, setSearch] = useState('')

  return (
    <div className="page-enter">
      <PageHeader
        title="Vendor Management"
        subtitle="Manage suppliers and parts vendors"
        actions={<button className="btn-primary flex items-center gap-2"><Plus size={15} /> Add Vendor</button>}
      />

      <div className="card mb-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search vendors..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockVendors.filter(v => v.name.toLowerCase().includes(search.toLowerCase())).map(v => (
          <div key={v.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                  <Truck size={16} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{v.name}</p>
                  <span className="badge badge-info">{v.category}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${v.status === 'Active' ? 'badge-success' : 'bg-gray-100 text-gray-500'}`}>{v.status}</span>
                <button className="p-1.5 hover:bg-gray-100 rounded-lg"><MoreVertical size={14} className="text-gray-400" /></button>
              </div>
            </div>
            <div className="space-y-1.5 text-xs text-gray-500 mb-3">
              <div className="flex items-center gap-2"><Phone size={11} />{v.phone} · {v.contact}</div>
              <div className="flex items-center gap-2"><Mail size={11} />{v.email}</div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-400">Outstanding</p>
                <p className={`text-sm font-bold ${v.outstandingAmount > 0 ? 'text-primary-600' : 'text-green-600'}`}>
                  {v.outstandingAmount > 0 ? `₹${v.outstandingAmount.toLocaleString('en-IN')}` : 'Cleared'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Terms</p>
                <p className="text-sm font-medium text-gray-700">{v.paymentTerms}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Rating</p>
                <div className="flex items-center gap-0.5">
                  <Star size={11} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold text-gray-800">{v.rating}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
