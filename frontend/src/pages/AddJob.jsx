import React, { useState, useMemo } from 'react'
import { User, Car, Settings, Shield, Package, FileText, ChevronRight, Search, Plus, Check, ArrowLeft, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApiMutation } from '../hooks'

// ── Mock service catalogue (replaces with API data when DB connected) ─────────

const SERVICES_DATA = [
  { id: 's1', name: 'Car Wash', category: 'Cleaning', duration: '1 hr', price: 500 },
  { id: 's2', name: 'Interior Cleaning', category: 'Cleaning', duration: '2 hrs', price: 1200 },
  { id: 's3', name: 'Ceramic Coating', category: 'Detailing', duration: '6 hrs', price: 8000 },
  { id: 's4', name: 'Denting & Painting', category: 'Body Work', duration: '3 days', price: 12000 },
  { id: 's5', name: 'Engine Service', category: 'Mechanical', duration: '4 hrs', price: 3500 },
  { id: 's6', name: 'Oil Change', category: 'Mechanical', duration: '1 hr', price: 1500 },
  { id: 's7', name: 'Brake Service', category: 'Mechanical', duration: '2 hrs', price: 2500 },
  { id: 's8', name: 'AC Repair', category: 'Electrical', duration: '3 hrs', price: 2000 },
  { id: 's9', name: 'Wheel Alignment', category: 'Mechanical', duration: '1 hr', price: 800 },
  { id: 's10', name: 'Battery Replacement', category: 'Electrical', duration: '30 min', price: 5500 },
  { id: 's11', name: 'Tyre Rotation', category: 'Tyres', duration: '45 min', price: 400 },
  { id: 's12', name: 'Full Service', category: 'Mechanical', duration: '6 hrs', price: 6500 },
]

const PPF_DATA = [
  { id: 'p1', name: 'Full Body PPF', warranty: '5 Years Warranty', price: 45000 },
  { id: 'p2', name: 'Front PPF', warranty: '3 Years Warranty', price: 18000 },
  { id: 'p3', name: 'Matte PPF', warranty: '5 Years Warranty', price: 52000 },
  { id: 'p4', name: 'Gloss PPF', warranty: '5 Years Warranty', price: 48000 },
]

const ACCESSORIES_DATA = [
  { id: 'a1', name: 'Seat Covers', category: 'Interior', price: 3500 },
  { id: 'a2', name: 'Android Screen', category: 'Electronics', price: 12000 },
  { id: 'a3', name: 'Alloy Wheels', category: 'Exterior', price: 28000 },
  { id: 'a4', name: 'Ambient Lights', category: 'Interior', price: 4500 },
  { id: 'a5', name: 'Reverse Camera', category: 'Electronics', price: 3200 },
  { id: 'a6', name: 'Dashcam', category: 'Electronics', price: 6500 },
]

const SERVICE_CATEGORIES = ['All', 'Cleaning', 'Detailing', 'Body Work', 'Mechanical', 'Electrical', 'Tyres']

const REFERRAL_SOURCES = ['Instagram', 'Facebook', 'Google', 'Referral', 'Walk-in', 'Advertisement']
const VEHICLE_TYPES = ['Sedan', 'SUV', 'Hatchback', 'Bike', 'Luxury', 'EV']
const TECHNICIANS = ['Unassigned', 'Ramesh Kumar', 'Suresh Patil', 'Vijay More', 'Ajay Yadav', 'Mohan Joshi', 'Kishore Nair']

const TODAY = new Date().toISOString().split('T')[0]

// ── Empty form state ──────────────────────────────────────────────────────────
const EMPTY_CUSTOMER = { phone: '', name: '', email: '', hasGst: false, jobDate: TODAY, referral: '' }
const EMPTY_VEHICLE = { make: '', model: '', year: '', plate: '', type: '' }
const EMPTY_PRICING = { labor: 0, discount: 0, gst: 0, notes: '' }

// ─────────────────────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────────────────────

export default function AddJob() {
  const navigate = useNavigate()
  const { mutate } = useApiMutation()

  const [customer, setCustomer] = useState(EMPTY_CUSTOMER)
  const [vehicle, setVehicle] = useState(EMPTY_VEHICLE)
  const [pricing, setPricing] = useState(EMPTY_PRICING)
  const [selectedServices, setSelectedServices] = useState([])
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // ── Pricing calculation ───────────────────────────────────────────────────
  const serviceSubtotal = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.price, 0),
    [selectedServices]
  )
  const subtotal = serviceSubtotal + Number(pricing.labor || 0)
  const discountAmt = Number(pricing.discount || 0)
  const gstAmt = Math.round(((subtotal - discountAmt) * Number(pricing.gst || 0)) / 100)
  const total = subtotal - discountAmt + gstAmt

  // ── Service toggle ────────────────────────────────────────────────────────
  const toggleItem = (item) => {
    setSelectedServices(prev =>
      prev.some(s => s.id === item.id) ? prev.filter(s => s.id !== item.id) : [...prev, item]
    )
  }
  const isSelected = (id) => selectedServices.some(s => s.id === id)
  const removeSelected = (id) => setSelectedServices(prev => prev.filter(s => s.id !== id))

  // ── Validation ────────────────────────────────────────────────────────────
  const validate = () => {
    const errs = {}
    if (!customer.phone.trim()) errs.phone = 'Required'
    if (!customer.name.trim()) errs.name = 'Required'
    if (!customer.jobDate) errs.jobDate = 'Required'
    if (!customer.referral) errs.referral = 'Required'
    if (!vehicle.make.trim()) errs.make = 'Required'
    if (!vehicle.model.trim()) errs.model = 'Required'
    if (!vehicle.plate.trim()) errs.plate = 'Required'
    if (!vehicle.type) errs.type = 'Required'
    return errs
  }

  const handleSubmit = async () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaving(true)
    const payload = {
      customer: customer.name, phone: customer.phone, email: customer.email,
      vehicle: `${vehicle.make} ${vehicle.model}`, reg_no: vehicle.plate,
      vehicleType: vehicle.type, service: selectedServices.map(s => s.name).join(', ') || 'General Service',
      estimate: total, date: customer.jobDate, status: 'Pending', priority: 'Normal',
      notes: pricing.notes,
    }
    await mutate('post', '/jobcards', payload)
    setSaving(false)
    setSaved(true)
    setTimeout(() => { setSaved(false); navigate('/job-cards') }, 1500)
  }

  const setC = (field, val) => { setCustomer(c => ({ ...c, [field]: val })); setErrors(e => ({ ...e, [field]: '' })) }
  const setV = (field, val) => { setVehicle(v => ({ ...v, [field]: val })); setErrors(e => ({ ...e, [field]: '' })) }

  return (
    <div className="page-enter max-w-3xl mx-auto">
      {/* ── Page Header ── */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex-shrink-0">
          <ArrowLeft size={16} className="text-gray-600" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Create New Job Card</h1>
          <p className="text-xs text-gray-500 mt-0.5">Fill in the details below to create a new service job card</p>
        </div>
      </div>

      {saved && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-sm text-green-700">
          <Check size={15} className="text-green-500" /> Job card created successfully! Redirecting…
        </div>
      )}

      <div className="space-y-4">
        {/* ── 1. Customer Information ── */}
        <SectionCard icon={<User size={16} className="text-red-500" />} title="Customer Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Phone Number" required error={errors.phone}>
              <input value={customer.phone} onChange={e => setC('phone', e.target.value)} placeholder="10-digit number" className={fldCls(errors.phone)} />
            </FormField>
            <FormField label="Customer Name" required error={errors.name}>
              <input value={customer.name} onChange={e => setC('name', e.target.value)} placeholder="John Doe" className={fldCls(errors.name)} />
            </FormField>
            <FormField label="Email Address" className="sm:col-span-2">
              <input value={customer.email} onChange={e => setC('email', e.target.value)} type="email" placeholder="john@example.com" className={fldCls()} />
            </FormField>
          </div>

          <div className="mt-3">
            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <input type="checkbox" checked={customer.hasGst} onChange={e => setC('hasGst', e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-red-500 focus:ring-red-300" />
              <span className="text-sm text-gray-700">Customer has GST number</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <FormField label="Job Date" required error={errors.jobDate}>
              <input type="date" value={customer.jobDate} onChange={e => setC('jobDate', e.target.value)} className={fldCls(errors.jobDate)} />
            </FormField>
            <FormField label="How did you hear about us?" required error={errors.referral}>
              <SelectField value={customer.referral} onChange={v => setC('referral', v)} options={REFERRAL_SOURCES} placeholder="Select referral source" error={errors.referral} />
            </FormField>
          </div>
        </SectionCard>

        {/* ── 2. Vehicle Information ── */}
        <SectionCard icon={<Car size={16} className="text-red-500" />} title="Vehicle Information">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <FormField label="Make" required error={errors.make}>
              <input value={vehicle.make} onChange={e => setV('make', e.target.value)} placeholder="e.g. Toyota" className={fldCls(errors.make)} />
            </FormField>
            <FormField label="Model" required error={errors.model}>
              <input value={vehicle.model} onChange={e => setV('model', e.target.value)} placeholder="e.g. Camry" className={fldCls(errors.model)} />
            </FormField>
            <FormField label="Year (Optional)">
              <input value={vehicle.year} onChange={e => setV('year', e.target.value)} placeholder="2024 or leave blank" className={fldCls()} />
            </FormField>
            <FormField label="License Plate" required error={errors.plate}>
              <input value={vehicle.plate} onChange={e => setV('plate', e.target.value)} placeholder="AA 00 AA 0000 / YY Bl" className={fldCls(errors.plate)} />
            </FormField>
          </div>
          <div className="mt-4">
            <FormField label="Vehicle Type" required error={errors.type}>
              <SelectField value={vehicle.type} onChange={v => setV('type', v)} options={VEHICLE_TYPES} placeholder="Select vehicle type" error={errors.type} />
            </FormField>
          </div>
        </SectionCard>

        {/* ── 3. Services Accordion ── */}
        <AccordionSection icon={<Settings size={16} className="text-red-500" />} title="Services">
          <ServicesContent items={SERVICES_DATA} categories={SERVICE_CATEGORIES} selected={selectedServices} onToggle={toggleItem} isSelected={isSelected} />
        </AccordionSection>

        {/* ── 4. PPF Accordion ── */}
        <AccordionSection icon={<Shield size={16} className="text-red-500" />} title="PPF (Paint Protection Film)">
          <PPFContent items={PPF_DATA} selected={selectedServices} onToggle={toggleItem} isSelected={isSelected} />
        </AccordionSection>

        {/* ── 5. Accessories Accordion ── */}
        <AccordionSection icon={<Package size={16} className="text-red-500" />} title="Accessories">
          <AccessoriesContent items={ACCESSORIES_DATA} selected={selectedServices} onToggle={toggleItem} isSelected={isSelected} />
        </AccordionSection>

        {/* ── Selected services chips ── */}
        {selectedServices.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Selected ({selectedServices.length})</p>
            <div className="flex flex-wrap gap-2">
              {selectedServices.map(s => (
                <span key={s.id} className="flex items-center gap-1.5 bg-red-50 border border-red-100 text-red-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  {s.name} — ₹{s.price.toLocaleString('en-IN')}
                  <button onClick={() => removeSelected(s.id)} className="hover:text-red-900"><X size={11} /></button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── 6. Pricing ── */}
        <SectionCard icon={<FileText size={16} className="text-red-500" />} title="Pricing">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <FormField label="Labor Charge (₹)">
              <input type="number" min="0" value={pricing.labor} onChange={e => setPricing(p => ({ ...p, labor: e.target.value }))} className={fldCls()} placeholder="0" />
            </FormField>
            <FormField label="Discount (₹)">
              <input type="number" min="0" value={pricing.discount} onChange={e => setPricing(p => ({ ...p, discount: e.target.value }))} className={fldCls()} placeholder="0" />
            </FormField>
            <FormField label="GST (%)">
              <input type="number" min="0" max="100" value={pricing.gst} onChange={e => setPricing(p => ({ ...p, gst: e.target.value }))} className={fldCls()} placeholder="0" />
            </FormField>
          </div>
          <FormField label="Service Notes">
            <textarea
              value={pricing.notes}
              onChange={e => setPricing(p => ({ ...p, notes: e.target.value }))}
              rows={3}
              placeholder="Additional notes for the invoice..."
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200 resize-none"
            />
          </FormField>
        </SectionCard>

        {/* ── 7. Estimated Pricing Summary ── */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <FileText size={16} className="text-red-500" />
            <h3 className="text-sm font-bold text-gray-900">Estimated Pricing</h3>
          </div>
          <div className="space-y-2.5">
            <PricingRow label="Subtotal" value={subtotal} />
            {discountAmt > 0 && <PricingRow label={`Discount`} value={-discountAmt} isDeduction />}
            <PricingRow label={`GST (${pricing.gst || 0}%)`} value={gstAmt} />
            <div className="border-t border-gray-200 pt-3 mt-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-gray-900">Total Estimated Cost</span>
                <span className="text-xl font-bold text-red-500">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 8. Action buttons ── */}
        <div className="flex justify-end gap-3 pb-6">
          <button onClick={() => navigate(-1)} className="px-6 py-2.5 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={saving} className="px-6 py-2.5 rounded-lg bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-sm">
            {saving ? 'Creating…' : 'Create Job Card'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Reusable section components
// ─────────────────────────────────────────────────────────────────────────────

function SectionCard({ icon, title, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-4">
        {icon} {title}
      </h3>
      {children}
    </div>
  )
}

function AccordionSection({ icon, title, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
      >
        <span className="text-sm font-bold text-gray-900 flex items-center gap-2">
          {icon} {title}
        </span>
        <ChevronRight
          size={16}
          className={`text-gray-400 transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-gray-100">
          {children}
        </div>
      )}
    </div>
  )
}

function FormField({ label, required, error, children, className = '' }) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  )
}

function SelectField({ value, onChange, options, placeholder, error }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200 appearance-none bg-white pr-8 cursor-pointer ${error ? 'border-red-400 bg-red-50' : 'border-gray-200'} ${!value ? 'text-gray-400' : 'text-gray-800'}`}
      >
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronRight size={14} className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none" />
    </div>
  )
}

const fldCls = (err) =>
  `w-full px-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200 transition-colors ${err ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-red-300'}`

function PricingRow({ label, value, isDeduction }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className={`font-semibold ${isDeduction ? 'text-green-600' : 'text-gray-800'}`}>
        {isDeduction ? '-' : ''}₹{Math.abs(value).toLocaleString('en-IN')}
      </span>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Accordion contents
// ─────────────────────────────────────────────────────────────────────────────

function ServicesContent({ items, categories, selected, onToggle, isSelected }) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const visible = items.filter(item => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory
    const matchSearch = !query || item.name.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="pt-4">
      {/* Search */}
      <div className="relative mb-3">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search services..."
          className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200"
        />
      </div>
      {/* Category chips */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${activeCategory === cat ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>
      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {visible.map(item => (
          <ServiceCard key={item.id} item={item} selected={isSelected(item.id)} onToggle={() => onToggle(item)} />
        ))}
      </div>
    </div>
  )
}

function ServiceCard({ item, selected, onToggle }) {
  return (
    <div
      onClick={onToggle}
      className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${selected ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'}`}
    >
      <div>
        <p className={`text-sm font-semibold ${selected ? 'text-red-700' : 'text-gray-800'}`}>{item.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">{item.duration} · <span className="font-medium">₹{item.price.toLocaleString('en-IN')}</span></p>
      </div>
      <button className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ${selected ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}>
        {selected ? <Check size={13} /> : <Plus size={13} />}
      </button>
    </div>
  )
}

function PPFContent({ items, onToggle, isSelected }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
      {items.map(item => {
        const sel = isSelected(item.id)
        return (
          <div
            key={item.id}
            onClick={() => onToggle(item)}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${sel ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}`}
          >
            <div className="flex items-center justify-between mb-2">
              <p className={`text-sm font-bold ${sel ? 'text-red-700' : 'text-gray-900'}`}>{item.name}</p>
              {sel && <Check size={14} className="text-red-500 flex-shrink-0" />}
            </div>
            <p className="text-xs text-gray-400 mb-2">{item.warranty}</p>
            <p className={`text-base font-bold ${sel ? 'text-red-600' : 'text-gray-800'}`}>₹{item.price.toLocaleString('en-IN')}</p>
            <button className={`mt-3 w-full py-1.5 rounded-lg text-xs font-semibold transition-colors ${sel ? 'bg-red-500 text-white' : 'border border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
              {sel ? 'Selected ✓' : 'Select'}
            </button>
          </div>
        )
      })}
    </div>
  )
}

function AccessoriesContent({ items, onToggle, isSelected }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4">
      {items.map(item => {
        const sel = isSelected(item.id)
        return (
          <div
            key={item.id}
            onClick={() => onToggle(item)}
            className={`p-3 rounded-xl border cursor-pointer transition-all text-center ${sel ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}`}
          >
            <p className={`text-sm font-semibold mb-1 ${sel ? 'text-red-700' : 'text-gray-800'}`}>{item.name}</p>
            <p className="text-xs text-gray-400 mb-1">{item.category}</p>
            <p className={`text-sm font-bold ${sel ? 'text-red-600' : 'text-gray-700'}`}>₹{item.price.toLocaleString('en-IN')}</p>
            {sel && <div className="mt-2 flex items-center justify-center gap-1 text-red-500 text-xs font-medium"><Check size={11} /> Added</div>}
          </div>
        )
      })}
    </div>
  )
}
