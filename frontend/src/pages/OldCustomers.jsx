import React, { useState } from 'react'
import { Search, Phone, Car, Clock, UserCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const mockOldCustomers = [
  { id: 1, name: 'Govind Rao', phone: '9876512345', vehicle: 'Maruti 800', regNo: 'MH01 OLD001', lastVisit: '2022-05-10', totalVisits: 12, totalSpend: 34500, status: 'Inactive' },
  { id: 2, name: 'Nalini Joshi', phone: '9845623456', vehicle: 'Hyundai Santro', regNo: 'MH02 OLD002', lastVisit: '2023-01-20', totalVisits: 7, totalSpend: 18200, status: 'Inactive' },
  { id: 3, name: 'Prakash Desai', phone: '9712734567', vehicle: 'Tata Indica', regNo: 'MH03 OLD003', lastVisit: '2022-11-05', totalVisits: 15, totalSpend: 52000, status: 'Inactive' },
  { id: 4, name: 'Suman Iyer', phone: '9823845678', vehicle: 'Mahindra Scorpio', regNo: 'MH04 OLD004', lastVisit: '2023-03-12', totalVisits: 4, totalSpend: 28600, status: 'Inactive' },
  { id: 5, name: 'Hemant Chauhan', phone: '9934956789', vehicle: 'Ford Figo', regNo: 'MH05 OLD005', lastVisit: '2022-08-30', totalVisits: 9, totalSpend: 22400, status: 'Inactive' },
]

export default function OldCustomers() {
  const [search, setSearch] = useState('')

  return (
    <div className="page-enter">
      <PageHeader title="Old Customers" subtitle="Previously serviced customers" />

      <div className="card mb-5 bg-amber-50 border border-amber-200">
        <div className="flex items-start gap-3">
          <UserCheck size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800">Re-engagement Opportunity</p>
            <p className="text-xs text-amber-700 mt-0.5">These customers haven't visited in over 6 months. Consider reaching out with a special offer to bring them back.</p>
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
              {mockOldCustomers.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map(c => (
                <tr key={c.id} className="table-row">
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
                    <p className="text-xs text-gray-400 flex items-center gap-1"><Car size={10} />{c.regNo}</p>
                  </td>
                  <td className="table-cell hidden md:table-cell"><p className="text-sm text-gray-700">{c.totalVisits} visits</p></td>
                  <td className="table-cell hidden md:table-cell"><p className="text-sm font-semibold text-gray-700">₹{c.totalSpend.toLocaleString('en-IN')}</p></td>
                  <td className="table-cell">
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Clock size={10} />{c.lastVisit}</div>
                  </td>
                  <td className="table-cell">
                    <button className="text-xs text-primary-600 font-medium hover:underline flex items-center gap-1"><Phone size={11} />Contact</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
