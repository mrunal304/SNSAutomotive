import React, { useState, useMemo } from 'react'
import { Plus, Search, Calendar, Car, User, Wrench, ChevronDown, X } from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'
import { useJobCards } from '../hooks'

// ── Constants ────────────────────────────────────────────────────────────────

const STATUS_TABS = [
  { key: 'All Jobs',    val: 'all' },
  { key: 'Pending',     val: 'Pending' },
  { key: 'In Progress', val: 'In Progress' },
  { key: 'Completed',   val: 'Completed' },
  { key: 'Cancelled',   val: 'Cancelled' },
]

const STATUS_BADGE = {
  Completed:    'bg-green-100 text-green-700 border border-green-200',
  'In Progress':'bg-blue-100 text-blue-700 border border-blue-200',
  Pending:      'bg-yellow-100 text-yellow-700 border border-yellow-200',
  Cancelled:    'bg-red-100 text-red-700 border border-red-200',
  Waiting:      'bg-yellow-100 text-yellow-700 border border-yellow-200',
}

const VEHICLE_TYPES = ['Hatchback / Small Sedan', 'Sedan', 'SUV / MPV', 'MUV', 'Truck / Commercial']
const SERVICE_TYPES = ['Full Service', 'AC Repair', 'Oil Change', 'Denting & Painting', 'Tyre Service', 'Electrical', 'Brake Service', 'Engine Repair', 'Transmission', 'Wheel Alignment']
const TECHNICIANS = ['Unassigned', 'Ramesh Kumar', 'Suresh Patil', 'Vijay More', 'Ajay Yadav', 'Mohan Joshi', 'Kishore Nair']
const STATUSES = ['Pending', 'In Progress', 'Completed', 'Cancelled']

const EMPTY_FORM = {
  customerName: '', phone: '', vehicleType: 'Hatchback / Small Sedan',
  vehicleModel: '', vehicleNumber: '', serviceType: 'Full Service',
  estimate: '', technician: 'Unassigned', notes: '', status: 'Pending',
}

function formatDate(str) {
  if (!str) return ''
  const d = new Date(str)
  return isNaN(d.getTime()) ? str : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function genJobId() {
  const year = new Date().getFullYear()
  return `JC-${year}-${Math.floor(100 + Math.random() * 900)}`
}

// ── Main Page ────────────────────────────────────────────────────────────────

export default function JobCards() {
  const { data: jobCards, loading, createJobCard } = useJobCards()
  const [localCards, setLocalCards] = useState(null)
  const cards = localCards ?? jobCards

  const [search, setSearch] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  // ── Derived counts for tabs ──────────────────────────────────────────────
  const countByStatus = useMemo(() => {
    const counts = { all: cards.length }
    STATUS_TABS.slice(1).forEach(t => {
      counts[t.val] = cards.filter(c => c.status === t.val).length
    })
    return counts
  }, [cards])

  // ── Filter logic ─────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return cards.filter(c => {
      const matchSearch = !q || (c.id || '').toLowerCase().includes(q) ||
        (c.customer || c.customerName || '').toLowerCase().includes(q) ||
        (c.vehicle || '').toLowerCase().includes(q) ||
        (c.reg_no || c.vehicleNumber || '').toLowerCase().includes(q)
      const matchStatus = activeTab === 'all' || c.status === activeTab
      const matchFrom = !dateFrom || new Date(c.date) >= new Date(dateFrom)
      const matchTo = !dateTo || new Date(c.date) <= new Date(dateTo)
      return matchSearch && matchStatus && matchFrom && matchTo
    })
  }, [cards, search, activeTab, dateFrom, dateTo])

  // ── Form handling ────────────────────────────────────────────────────────
  const setField = (field, value) => setForm(f => ({ ...f, [field]: value }))
  const clearErr = field => setErrors(e => ({ ...e, [field]: '' }))

  const validate = () => {
    const errs = {}
    if (!form.customerName.trim()) errs.customerName = 'Required'
    if (!form.phone.trim()) errs.phone = 'Required'
    if (!form.vehicleModel.trim()) errs.vehicleModel = 'Required'
    if (!form.vehicleNumber.trim()) errs.vehicleNumber = 'Required'
    return errs
  }

  const handleSave = async () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaving(true)
    const payload = {
      customer: form.customerName,
      phone: form.phone,
      vehicle: form.vehicleModel,
      vehicleType: form.vehicleType,
      reg_no: form.vehicleNumber,
      service: form.serviceType,
      technician: form.technician,
      estimate: parseFloat(form.estimate) || 0,
      notes: form.notes,
      status: form.status,
      date: new Date().toISOString().split('T')[0],
      priority: 'Normal',
    }
    const result = await createJobCard(payload)
    const newCard = result.success && result.data
      ? result.data
      : { ...payload, id: genJobId() }
    setLocalCards([newCard, ...(localCards ?? jobCards)])
    setSaving(false)
    setModalOpen(false)
    setForm(EMPTY_FORM)
    setErrors({})
  }

  const handleClose = () => { setModalOpen(false); setForm(EMPTY_FORM); setErrors({}) }

  return (
    <div className="page-enter">
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Cards</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage and track all service jobs</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm"
        >
          <Plus size={16} /> New Job Card
        </button>
      </div>

      {/* ── Search + Date Filters ── */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by job #, customer, vehicle..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 bg-white"
          />
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={15} className="text-gray-400 flex-shrink-0" />
          <input
            type="date"
            value={dateFrom}
            onChange={e => setDateFrom(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-300 bg-white text-gray-600 cursor-pointer"
          />
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={15} className="text-gray-400 flex-shrink-0" />
          <input
            type="date"
            value={dateTo}
            onChange={e => setDateTo(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-300 bg-white text-gray-600 cursor-pointer"
          />
        </div>
      </div>

      {/* ── Status Tabs ── */}
      <div className="flex flex-wrap gap-2 mb-6">
        {STATUS_TABS.map(tab => {
          const isActive = activeTab === tab.val
          return (
            <button
              key={tab.val}
              onClick={() => setActiveTab(tab.val)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                isActive
                  ? 'bg-white border-gray-800 text-gray-900 shadow-sm'
                  : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-700'
              }`}
            >
              {tab.key}
              <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${isActive ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-500'}`}>
                {countByStatus[tab.val] ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      {/* ── Card Grid ── */}
      {loading ? (
        <LoadingSpinner fullPage />
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400 text-sm">No job cards found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(card => (
            <JobCard key={card.id} card={card} statusBadge={STATUS_BADGE} />
          ))}
        </div>
      )}

      {/* ── New Job Card Modal ── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={handleClose} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl z-10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between px-7 pt-6 pb-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
              <div>
                <h2 className="text-lg font-bold text-gray-900">New Job Card</h2>
                <p className="text-xs text-gray-500 mt-0.5">Create a new service job for a customer</p>
              </div>
              <button onClick={handleClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>

            <div className="px-7 py-5 space-y-4">
              {/* Customer Name + Phone */}
              <div className="grid grid-cols-2 gap-4">
                <ModalField label="Customer Name" required error={errors.customerName}>
                  <input value={form.customerName} onChange={e => { setField('customerName', e.target.value); clearErr('customerName') }} placeholder="Customer name" className={modalInputCls(errors.customerName)} />
                </ModalField>
                <ModalField label="Phone Number" required error={errors.phone}>
                  <input value={form.phone} onChange={e => { setField('phone', e.target.value); clearErr('phone') }} placeholder="Phone number" className={modalInputCls(errors.phone)} />
                </ModalField>
              </div>

              {/* Vehicle Type + Model */}
              <div className="grid grid-cols-2 gap-4">
                <ModalField label="Vehicle Type">
                  <ModalSelect value={form.vehicleType} onChange={v => setField('vehicleType', v)} options={VEHICLE_TYPES} />
                </ModalField>
                <ModalField label="Vehicle Model" required error={errors.vehicleModel}>
                  <input value={form.vehicleModel} onChange={e => { setField('vehicleModel', e.target.value); clearErr('vehicleModel') }} placeholder="e.g. 2024 Honda City" className={modalInputCls(errors.vehicleModel)} />
                </ModalField>
              </div>

              {/* Vehicle Number + Service Type */}
              <div className="grid grid-cols-2 gap-4">
                <ModalField label="Vehicle Number" required error={errors.vehicleNumber}>
                  <input value={form.vehicleNumber} onChange={e => { setField('vehicleNumber', e.target.value); clearErr('vehicleNumber') }} placeholder="e.g. MH01 AB1234" className={modalInputCls(errors.vehicleNumber)} />
                </ModalField>
                <ModalField label="Service Type">
                  <ModalSelect value={form.serviceType} onChange={v => setField('serviceType', v)} options={SERVICE_TYPES} />
                </ModalField>
              </div>

              {/* Estimate + Technician */}
              <div className="grid grid-cols-2 gap-4">
                <ModalField label="Estimated Cost (₹)">
                  <input type="number" value={form.estimate} onChange={e => setField('estimate', e.target.value)} placeholder="0.00" className={modalInputCls()} />
                </ModalField>
                <ModalField label="Technician">
                  <ModalSelect value={form.technician} onChange={v => setField('technician', v)} options={TECHNICIANS} />
                </ModalField>
              </div>

              {/* Status */}
              <ModalField label="Status">
                <ModalSelect value={form.status} onChange={v => setField('status', v)} options={STATUSES} />
              </ModalField>

              {/* Notes */}
              <ModalField label="Notes (Optional)">
                <textarea
                  value={form.notes}
                  onChange={e => setField('notes', e.target.value)}
                  rows={3}
                  placeholder="Any additional notes..."
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"
                />
              </ModalField>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button onClick={handleSave} disabled={saving} className="bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors">
                  {saving ? 'Saving...' : 'Save Job Card'}
                </button>
                <button onClick={handleClose} className="px-6 py-2.5 rounded-lg text-sm font-semibold border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Job Card component ───────────────────────────────────────────────────────

function JobCard({ card, statusBadge }) {
  const name = card.customer || card.customerName || ''
  const phone = card.phone || ''
  const vehicle = card.vehicle || card.vehicleModel || ''
  const regNo = card.reg_no || card.vehicleNumber || ''
  const service = card.service || card.serviceType || ''
  const vehicleType = card.vehicleType || (card.vehicle ? guessVehicleType(vehicle) : 'SUV / MPV')
  const estimate = card.estimate || 0
  const tech = card.technician || 'Unassigned'
  const status = card.status || 'Pending'

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col">
      {/* Top section */}
      <div className="px-4 pt-4 pb-3 border-b border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-base font-bold text-red-500">{card.id}</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusBadge[status] || 'bg-gray-100 text-gray-600'}`}>
            {status}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
          <Calendar size={12} className="flex-shrink-0" />
          <span>{formatDate(card.date)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Car size={12} className="text-gray-400 flex-shrink-0" />
          <span className="text-xs text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded">{vehicleType}</span>
        </div>
      </div>

      {/* Middle section */}
      <div className="px-4 py-3 space-y-2.5 flex-1">
        {/* Customer */}
        <div className="flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <User size={13} className="text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">{name}</p>
            <p className="text-xs text-gray-400">{phone}</p>
          </div>
        </div>

        {/* Vehicle */}
        <div className="flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Car size={13} className="text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">{vehicle}</p>
            <p className="text-xs text-gray-400">{regNo}</p>
          </div>
        </div>

        {/* Service */}
        <div className="flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Wrench size={13} className="text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">{service}</p>
            {card.notes && <p className="text-xs text-gray-400">{card.notes}</p>}
          </div>
        </div>
      </div>

      {/* Cost + Technician row */}
      <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Estimated Cost</p>
          <p className="text-lg font-bold text-gray-900">₹ {Number(estimate).toLocaleString('en-IN')}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Technician</p>
          <p className={`text-sm font-semibold ${tech === 'Unassigned' ? 'text-gray-400' : 'text-gray-800'}`}>{tech}</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-2 px-4 pb-4">
        <button className="py-2 rounded-lg text-xs font-semibold border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors uppercase tracking-wide">
          View Details
        </button>
        <button className="py-2 rounded-lg text-xs font-semibold bg-red-500 hover:bg-red-600 text-white transition-colors uppercase tracking-wide">
          Edit Job Card
        </button>
      </div>
    </div>
  )
}

// ── Helper components ────────────────────────────────────────────────────────

function ModalField({ label, required, error, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wide">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  )
}

function ModalSelect({ value, onChange, options }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 appearance-none bg-white pr-8 cursor-pointer"
      >
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    </div>
  )
}

const modalInputCls = (err) =>
  `w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 ${err ? 'border-red-400 bg-red-50' : 'border-gray-200'}`

function guessVehicleType(vehicleName) {
  const v = (vehicleName || '').toLowerCase()
  if (/fortuner|innova|xuv|creta|nexon|duster|brezza|seltos|kia|hycross/.test(v)) return 'SUV / MPV'
  if (/city|verna|ciaz|octavia|camry/.test(v)) return 'Sedan'
  if (/baleno|swift|polo|i20|i10|alto|wagon/.test(v)) return 'Hatchback / Small Sedan'
  return 'SUV / MPV'
}
