import React from 'react'
import { TrendingUp, TrendingDown, BarChart2, PieChart, Wrench } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAnalytics } from '../hooks'

const SERVICE_COLORS = ['bg-primary-500', 'bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-yellow-500', 'bg-orange-500']

export default function Analytics() {
  const { data: analytics, loading } = useAnalytics()

  if (loading) return <LoadingSpinner fullPage />

  const { monthly_revenue = [], months = [], service_breakdown = [], top_technicians = [], summary = {} } = analytics
  const maxRevenue = Math.max(...monthly_revenue, 1)

  const summaryCards = [
    { label: 'Revenue (Month)', value: `₹${((summary.revenue || 0) / 1000).toFixed(0)}K`, trend: 'up', change: `+${summary.revenue_change || 0}%` },
    { label: 'Total Jobs', value: summary.total_jobs || 0, trend: 'up', change: `+${summary.jobs_change || 0}%` },
    { label: 'New Customers', value: summary.new_customers || 0, trend: 'up', change: `+${summary.customers_change || 0}%` },
    { label: 'Avg Job Value', value: `₹${((summary.avg_job_value || 0)).toLocaleString('en-IN')}`, trend: 'down', change: `${summary.avg_change || 0}%` },
  ]

  const totalCount = service_breakdown.reduce((s, x) => s + x.count, 0) || 1

  return (
    <div className="page-enter">
      <PageHeader title="Analytics" subtitle="Business performance insights" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {summaryCards.map(m => (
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
        {/* Revenue Bar Chart */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={16} className="text-primary-500" />
            <h3 className="text-sm font-semibold text-gray-900">Monthly Revenue</h3>
          </div>
          <div className="flex items-end gap-2 h-40">
            {monthly_revenue.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <p className="text-xs text-gray-500 font-medium">₹{(val / 1000).toFixed(0)}K</p>
                <div className="w-full rounded-t-md bg-primary-500 opacity-80 hover:opacity-100 transition-opacity cursor-pointer" style={{ height: `${(val / maxRevenue) * 100}%` }} />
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
            {service_breakdown.map((s, i) => {
              const pct = Math.round((s.count / totalCount) * 100)
              return (
                <div key={s.service}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-700 font-medium">{s.service}</span>
                    <span className="text-gray-500">{s.count} jobs · ₹{(s.revenue / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${SERVICE_COLORS[i % SERVICE_COLORS.length]} rounded-full`} style={{ width: `${pct}%` }} />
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
              {top_technicians.map((t, i) => (
                <TechnicianRow key={t.name} technician={t} rank={i + 1} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function TechnicianRow({ technician: t, rank }) {
  return (
    <tr className="table-row">
      <td className="table-cell">
        <div className="flex items-center gap-2">
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${rank === 1 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>{rank}</span>
          <span className="text-sm font-medium text-gray-800">{t.name}</span>
        </div>
      </td>
      <td className="table-cell text-sm text-gray-700">{t.jobs}</td>
      <td className="table-cell text-sm font-semibold text-gray-800">₹{t.revenue.toLocaleString('en-IN')}</td>
      <td className="table-cell text-sm text-gray-700">⭐ {t.rating}</td>
    </tr>
  )
}
