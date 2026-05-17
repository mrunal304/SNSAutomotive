import React, { useState } from 'react'
import { Plus, Search, Truck, Phone, Mail, Star, MoreVertical } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useVendors } from '../hooks'

export default function VendorManagement() {
  const { data: vendors, loading } = useVendors()
  const [search, setSearch] = useState('')

  const filtered = vendors.filter(v => (v.name || '').toLowerCase().includes(search.toLowerCase()))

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
      {loading ? <LoadingSpinner fullPage /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(v => <VendorCard key={v.id} vendor={v} />)}
          {filtered.length === 0 && <p className="text-sm text-gray-400 col-span-2 text-center py-12">No vendors found</p>}
        </div>
      )}
    </div>
  )
}

function VendorCard({ vendor: v }) {
  return (
    <div className="card hover:shadow-md transition-shadow">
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
          <p className={`text-sm font-bold ${(v.outstanding_amount || 0) > 0 ? 'text-primary-600' : 'text-green-600'}`}>
            {(v.outstanding_amount || 0) > 0 ? `₹${v.outstanding_amount.toLocaleString('en-IN')}` : 'Cleared'}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Terms</p>
          <p className="text-sm font-medium text-gray-700">{v.payment_terms}</p>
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
  )
}
