import React, { useState } from 'react'
import { Save, Settings as SettingsIcon, Bell, Shield, Palette, Building } from 'lucide-react'
import PageHeader from '../components/PageHeader'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { key: 'general', label: 'General', icon: Building },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'security', label: 'Security', icon: Shield },
    { key: 'appearance', label: 'Appearance', icon: Palette },
  ]

  return (
    <div className="page-enter max-w-3xl">
      <PageHeader title="Settings" subtitle="Configure your CRM preferences" />

      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {tabs.map(t => {
          const Icon = t.icon
          return (
            <button key={t.key} onClick={() => setActiveTab(t.key)} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${activeTab === t.key ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
              <Icon size={13} />{t.label}
            </button>
          )
        })}
      </div>

      {activeTab === 'general' && (
        <div className="space-y-5">
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Business Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Business Name', value: 'SNS Automotive' },
                { label: 'GST Number', value: '27AABCS1429B1Z1' },
                { label: 'Phone', value: '+91 9876500000' },
                { label: 'Email', value: 'info@snsautomotive.com' },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">{f.label}</label>
                  <input defaultValue={f.value} className="input-field" />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Address</label>
                <textarea rows={2} defaultValue="Plot No. 45, Industrial Area, Pune - 411045, Maharashtra" className="input-field resize-none" />
              </div>
            </div>
          </div>
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Invoice Settings</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Invoice Prefix</label>
                <input defaultValue="INV" className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Job Card Prefix</label>
                <input defaultValue="JC" className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Default GST (%)</label>
                <input type="number" defaultValue="18" className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Currency</label>
                <select className="input-field"><option>INR (₹)</option><option>USD ($)</option></select>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} className={`btn-primary flex items-center gap-2 transition-all ${saved ? 'bg-green-600 hover:bg-green-700' : ''}`}>
              <Save size={15} />{saved ? 'Saved!' : 'Save Changes'}
            </button>
            <button className="btn-secondary">Reset</button>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Notification Preferences</h3>
          <div className="space-y-4">
            {[
              { label: 'New Job Card Created', desc: 'Notify when a new job card is created' },
              { label: 'Payment Received', desc: 'Notify when customer payment is recorded' },
              { label: 'Appointment Reminder', desc: 'Send reminders 1 hour before appointments' },
              { label: 'Job Status Update', desc: 'Notify when job status changes' },
              { label: 'Low Inventory Alert', desc: 'Alert when parts inventory is low' },
              { label: 'Warranty Expiry', desc: 'Alert 30 days before warranty expires' },
            ].map((n, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{n.label}</p>
                  <p className="text-xs text-gray-400">{n.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={i < 4} className="sr-only peer" />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-600" />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="space-y-5">
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Change Password</h3>
            <div className="space-y-3 max-w-sm">
              {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                <div key={label}>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}</label>
                  <input type="password" className="input-field" placeholder="••••••••" />
                </div>
              ))}
              <button className="btn-primary flex items-center gap-2 mt-2"><Save size={15} />Update Password</button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'appearance' && (
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Theme Settings</h3>
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-gray-600 mb-2">Primary Color</p>
              <div className="flex gap-2">
                {['#e11d48', '#2563eb', '#7c3aed', '#059669', '#d97706'].map(color => (
                  <button key={color} className={`w-8 h-8 rounded-lg border-2 ${color === '#e11d48' ? 'border-gray-800' : 'border-transparent'}`} style={{ background: color }} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-600 mb-2">Color Mode</p>
              <div className="flex gap-2">
                {['Light', 'Dark', 'System'].map(m => (
                  <button key={m} className={`px-4 py-2 rounded-lg text-xs font-medium border ${m === 'Light' ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{m}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
