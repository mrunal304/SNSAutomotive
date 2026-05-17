import React, { useState } from 'react'
import { Search, Phone, Mail, Plus, X, ChevronDown, Eye, Send, Trash2 } from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'
import { useInquiries } from '../hooks'

const SERVICES = ['All Services', 'Full Service', 'AC Repair', 'Oil Change', 'Denting & Painting', 'Tyre Service', 'Electrical', 'Brake Service']
const STATUSES = ['All Status', 'Inquired', 'Contacted', 'Converted', 'Closed']
const PRIORITIES = ['All Priority', 'High', 'Medium', 'Low']

const PRIORITY_BADGE = {
  High: 'bg-red-100 text-red-600 border border-red-200',
  Medium: 'bg-yellow-100 text-yellow-600 border border-yellow-200',
  Low: 'bg-green-100 text-green-600 border border-green-200',
}

const EMPTY_FORM = { customerName: '', phone: '', email: '', priority: 'Medium', notes: '', service: 'Full Service' }

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function Inquiry() {
  // API-driven: data comes from useInquiries hook (GET /api/inquiries → FastAPI)
  // When MySQL is connected, FastAPI returns DB records — UI unchanged.
  const { data: serverInquiries, loading, createInquiry, deleteInquiry } = useInquiries()
  const [localInquiries, setLocalInquiries] = useState(null)
  const inquiries = localInquiries ?? serverInquiries

  const [search, setSearch] = useState('')
  const [serviceFilter, setServiceFilter] = useState('All Services')
  const [statusFilter, setStatusFilter] = useState('All Status')
  const [priorityFilter, setPriorityFilter] = useState('All Priority')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const filtered = inquiries.filter(inq => {
    const q = search.toLowerCase()
    const matchSearch = (inq.customerName || inq.customer_name || '').toLowerCase().includes(q) ||
      (inq.phone || '').includes(q) || (inq.id || '').toLowerCase().includes(q)
    const matchService = serviceFilter === 'All Services' || inq.service === serviceFilter
    const matchStatus = statusFilter === 'All Status' || inq.status === statusFilter
    const matchPriority = priorityFilter === 'All Priority' || inq.priority === priorityFilter
    return matchSearch && matchService && matchStatus && matchPriority
  })

  const validate = () => {
    const errs = {}
    if (!form.customerName.trim()) errs.customerName = 'Customer name is required'
    if (!form.phone.trim()) errs.phone = 'Phone number is required'
    return errs
  }

  const handleSave = async () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSaving(true)
    const payload = {
      customer_name: form.customerName,
      phone: form.phone,
      email: form.email || 'N/A',
      notes: form.notes ? `"${form.notes}"` : '-',
      priority: form.priority,
      status: 'Inquired',
      service: form.service,
      date: new Date().toISOString().split('T')[0],
    }
    const result = await createInquiry(payload)
    if (result.success && result.data) {
      setLocalInquiries([result.data, ...inquiries])
    } else {
      // Optimistic local add when API unavailable
      const localNew = { ...payload, id: 'INQ-' + Math.floor(100000000 + Math.random() * 900000000), customerName: form.customerName }
      setLocalInquiries([localNew, ...inquiries])
    }
    setSaving(false)
    setModalOpen(false)
    setForm(EMPTY_FORM)
    setErrors({})
  }

  const handleDelete = async (id) => {
    await deleteInquiry(id)
    setLocalInquiries(inquiries.filter(i => i.id !== id))
  }

  const handleClose = () => { setModalOpen(false); setForm(EMPTY_FORM); setErrors({}) }

  return (
    <div className="page-enter">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
        <p className="text-sm text-gray-500 mt-1">Manage service and product inquiries from potential customers</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 bg-white" />
        </div>
        <div className="flex flex-wrap gap-2">
          <SelectFilter value={serviceFilter} onChange={setServiceFilter} options={SERVICES} />
          <SelectFilter value={statusFilter} onChange={setStatusFilter} options={STATUSES} />
          <SelectFilter value={priorityFilter} onChange={setPriorityFilter} options={PRIORITIES} />
        </div>
      </div>

      <div className="mb-5">
        <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm">
          <Plus size={16} /> Add Inquiry
        </button>
      </div>

      {loading ? <LoadingSpinner fullPage /> : (
        <div className="space-y-4">
          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400 text-sm">No inquiries found.</div>
          )}
          {filtered.map(inq => (
            <InquiryCard key={inq.id} inquiry={inq} onDelete={handleDelete} priorityBadge={PRIORITY_BADGE} />
          ))}
        </div>
      )}

      {/* Add Inquiry Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={handleClose} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl z-10">
            <div className="flex items-start justify-between px-7 pt-7 pb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Inquiry</h2>
                <p className="text-sm text-gray-500 mt-0.5">Create a new inquiry for a customer</p>
              </div>
              <button onClick={handleClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors mt-0.5">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-7 pb-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">Customer Name <span className="text-red-500">*</span></label>
                  <input value={form.customerName} onChange={e => { setForm({ ...form, customerName: e.target.value }); setErrors({ ...errors, customerName: '' }) }} placeholder="Customer name" className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 ${errors.customerName ? 'border-red-400 bg-red-50' : 'border-gray-200'}`} />
                  {errors.customerName && <p className="text-xs text-red-500 mt-1">{errors.customerName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">Phone Number <span className="text-red-500">*</span></label>
                  <input value={form.phone} onChange={e => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: '' }) }} placeholder="Phone number" className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 ${errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200'}`} />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">Email address (optional)</label>
                  <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email address (optional)" type="email" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">Priority <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 appearance-none bg-white pr-8 cursor-pointer">
                      <option>High</option><option>Medium</option><option>Low</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">Notes (Optional)</label>
                <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={4} placeholder="Add any additional notes or special requests..." className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 resize-none" />
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={handleSave} disabled={saving} className="bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors">
                  {saving ? 'Saving...' : 'Save Inquiry'}
                </button>
                <button onClick={handleClose} className="px-6 py-2.5 rounded-lg text-sm font-semibold border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function SelectFilter({ value, onChange, options }) {
  return (
    <div className="relative">
      <select value={value} onChange={e => onChange(e.target.value)} className="appearance-none bg-white border border-gray-200 rounded-lg pl-3 pr-8 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer hover:border-gray-300 transition-colors">
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    </div>
  )
}

function InquiryCard({ inquiry: inq, onDelete, priorityBadge }) {
  const name = inq.customerName || inq.customer_name || ''
  const notes = inq.notes || '-'
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-5">
      <div className="flex flex-col lg:flex-row gap-5">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Customer Name</p>
          <p className="text-xl font-bold text-gray-900 mb-3">{name}</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2 mb-3">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Phone Number</p>
              <div className="flex items-center gap-1.5 text-blue-600 text-sm font-medium">
                <Phone size={13} className="flex-shrink-0" /><span>{inq.phone}</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Email Address</p>
              <div className="flex items-center gap-1.5 text-blue-600 text-sm font-medium">
                <Mail size={13} className="flex-shrink-0" /><span>{inq.email || 'N/A'}</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Priority Status</p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Priority :-</span>
                <span className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase ${priorityBadge[inq.priority] || 'bg-gray-100 text-gray-600'}`}>{inq.priority}</span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Special Notes</p>
            <div className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2.5 text-sm text-gray-600 italic">{notes}</div>
          </div>
        </div>
        <div className="lg:w-56 flex-shrink-0 flex flex-col gap-3">
          <div className="flex lg:flex-col gap-4 lg:gap-1 text-xs text-gray-500">
            <span>Inquiry ID: <span className="font-semibold text-gray-700">{inq.id}</span></span>
            <span>Date: <span className="font-semibold text-gray-700">{formatDate(inq.date)}</span></span>
          </div>
          <div className="border border-gray-300 rounded-lg py-2 text-center">
            <span className="text-xs font-bold tracking-widest text-gray-700 uppercase">{inq.status}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-xs font-bold uppercase transition-colors flex items-center justify-center gap-1"><Eye size={12} /> View</button>
            <button className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-xs font-bold uppercase transition-colors flex items-center justify-center gap-1"><Send size={12} /> Send</button>
            <button onClick={() => onDelete(inq.id)} className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-xs font-bold uppercase transition-colors flex items-center justify-center gap-1"><Trash2 size={12} /> Del</button>
          </div>
        </div>
      </div>
    </div>
  )
}
