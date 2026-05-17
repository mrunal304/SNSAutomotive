import React, { useState } from 'react'
import { Search, Phone, Car, Clock, UserCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useOldCustomers } from '../hooks'

export default function OldCustomers() {
  const { data: customers, loading } = useOldCustomers()
  const [search, setSearch] = useState('')

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search))

  return (
    <div className="page-enter">
      <PageHeader title="Old Customers" subtitle="Previously serviced customers" />

      <div className="card mb-5 bg-amber-50 border border-amber-200">
        <div className="flex items-start gap-3">
          <UserCheck size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800">Re-engagement Opportunity</p>
            <p className="text-xs text-amber-700 mt-0.5">{customers.length} customers haven't visited in over 6 months. Consider reaching out with a special offer to bring them back.</p>
          </div>
        </div>
      </div>

      <div className="card mb-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search old customers..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        {loading ? <LoadingSpinner fullPage /> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Customer</th>
                  <th className="table-header hidden sm:table-cell">Vehicle</th>
                  <th className="table-header hidden md:table-cell">Total Visits</th>
                  <th className="table-header hidden md:table-cell">Total Spend</th>
                  <th className="table-header">Last Visit</th>
                  <th className="table-header">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-12 text-sm text-gray-400">No old customers found</td></tr>
                ) : filtered.map(c => (
                  <OldCustomerRow key={c.id} customer={c} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function OldCustomerRow({ customer: c }) {
  return (
    <tr className="table-row">
      <td className="table-cell">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-xs font-bold">{c.name.charAt(0)}</div>
          <div>
            <p className="text-sm font-medium text-gray-700">{c.name}</p>
            <p className="text-xs text-gray-400 flex items-center gap-1"><Phone size={10} />{c.phone}</p>
          </div>
        </div>
      </td>
      <td className="table-cell hidden sm:table-cell">
        <p className="text-sm text-gray-600">{c.vehicle}</p>
        <p className="text-xs text-gray-400 flex items-center gap-1"><Car size={10} />{c.reg_no}</p>
      </td>
      <td className="table-cell hidden md:table-cell"><p className="text-sm text-gray-700">{c.total_visits} visits</p></td>
      <td className="table-cell hidden md:table-cell"><p className="text-sm font-semibold text-gray-700">₹{(c.total_spend || 0).toLocaleString('en-IN')}</p></td>
      <td className="table-cell">
        <div className="flex items-center gap-1 text-xs text-gray-500"><Clock size={10} />{c.last_visit}</div>
      </td>
      <td className="table-cell">
        <button className="text-xs text-primary-600 font-medium hover:underline flex items-center gap-1"><Phone size={11} />Contact</button>
      </td>
    </tr>
  )
}
