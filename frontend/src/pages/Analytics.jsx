import React from 'react'
import { TrendingUp, TrendingDown, BarChart2, PieChart, Users, Wrench } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']
const revenueData = [120000, 145000, 98000, 167000, 152000, 185000]
const maxRevenue = Math.max(...revenueData)

const serviceBreakdown = [
  { service: 'Full Service', count: 45, revenue: 189000, color: 'bg-primary-500' },
  { service: 'Repair & Diagnostics', count: 32, revenue: 134400, color: 'bg-blue-500' },
  { service: 'Denting & Painting', count: 18, revenue: 162000, color: 'bg-purple-500' },
  { service: 'Oil & Filter Change', count: 67, revenue: 87100, color: 'bg-green-500' },
  { service: 'Tyre Services', count: 29, revenue: 52200, color: 'bg-yellow-500' },
  { service: 'AC Service', count: 24, revenue: 72000, color: 'bg-orange-500' },
]

const topTechs = [
  { name: 'Ajay Yadav', jobs: 52, revenue: 312000, rating: 4.9 },
  { name: 'Ramesh Kumar', jobs: 48, revenue: 249600, rating: 4.8 },
  { name: 'Kishore Nair', jobs: 41, revenue: 213200, rating: 4.7 },
  { name: 'Suresh Patil', jobs: 38, revenue: 172900, rating: 4.6 },
]

export default function Analytics() {
  return (
    <div className="page-enter">
      <PageHeader title="Analytics" subtitle="Business performance insights" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {[
          { label: 'Revenue (Month)', value: '₹1,85,000', trend: 'up', change: '+18%' },
          { label: 'Total Jobs', value: '215', trend: 'up', change: '+12%' },
          { label: 'New Customers', value: '34', trend: 'up', change: '+8%' },
          { label: 'Avg Job Value', value: '₹4,200', trend: 'down', change: '-3%' },
        ].map(m => (
          <div key={m.label} className="card">
            <p className="text-xs text-gray-500 mb-1">{m.label}</p>
            <p className="text-xl font-bold text-gray-900">{m.value}</p>
            <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${m.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
              {m.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {m.change} vs last month
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Revenue Chart */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={16} className="text-primary-500" />
            <h3 className="text-sm font-semibold text-gray-900">Monthly Revenue</h3>
          </div>
          <div className="flex items-end gap-2 h-40">
            {revenueData.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <p className="text-xs text-gray-500 font-medium">₹{(val/1000).toFixed(0)}K</p>
                <div
                  className="w-full rounded-t-md bg-primary-500 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                  style={{ height: `${(val / maxRevenue) * 100}%` }}
                />
                <p className="text-xs text-gray-400">{months[i]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service Breakdown */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <PieChart size={16} className="text-primary-500" />
            <h3 className="text-sm font-semibold text-gray-900">Service Breakdown</h3>
          </div>
          <div className="space-y-3">
            {serviceBreakdown.map(s => {
              const pct = Math.round((s.count / serviceBreakdown.reduce((sum,x)=>sum+x.count,0)) * 100)
              return (
                <div key={s.service}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-700 font-medium">{s.service}</span>
                    <span className="text-gray-500">{s.count} jobs · ₹{(s.revenue/1000).toFixed(0)}K</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${s.color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Top Technicians */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Wrench size={16} className="text-primary-500" />
          <h3 className="text-sm font-semibold text-gray-900">Top Performing Technicians</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-header">Technician</th>
                <th className="table-header">Jobs Completed</th>
                <th className="table-header">Revenue Generated</th>
                <th className="table-header">Rating</th>
              </tr>
            </thead>
            <tbody>
              {topTechs.map((t, i) => (
                <tr key={t.name} className="table-row">
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>{i+1}</span>
                      <span className="text-sm font-medium text-gray-800">{t.name}</span>
                    </div>
                  </td>
                  <td className="table-cell text-sm text-gray-700">{t.jobs}</td>
                  <td className="table-cell text-sm font-semibold text-gray-800">₹{t.revenue.toLocaleString('en-IN')}</td>
                  <td className="table-cell text-sm text-gray-700">⭐ {t.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
