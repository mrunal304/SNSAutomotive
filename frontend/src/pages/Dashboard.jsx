import React, { useState } from 'react'
import { MessageSquare, DollarSign, Wrench, CheckCircle, Clock, Car, Users, TrendingUp, Plus, ArrowRight } from 'lucide-react'
import StatCard from '../components/StatCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { useDashboard } from '../hooks'
import { Link } from 'react-router-dom'

const STATUS_BADGE = {
  'In Progress': 'badge-info',
  'Completed': 'badge-success',
  'Waiting': 'badge-warning',
}

export default function Dashboard() {
  const { stats, balanceAccounts, recentJobs, todayAppointments } = useDashboard()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterBy, setFilterBy] = useState('all')

  const filteredAccounts = (balanceAccounts.data || []).filter(acc => {
    const q = searchQuery.toLowerCase()
    const matchSearch = acc.name.toLowerCase().includes(q) || acc.phone.includes(q) || (acc.vehicle || '').toLowerCase().includes(q)
    if (filterBy === 'high') return matchSearch && acc.pendingAmount > 20000
    if (filterBy === 'low') return matchSearch && acc.pendingAmount <= 20000
    return matchSearch
  })

  const s = stats.data || {}

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mt-0.5">Welcome back, here's what's happening at SNS Automotive today.</p>
        </div>
        <Link to="/add-job" className="btn-primary flex items-center gap-2 self-start sm:self-auto">
          <Plus size={15} /> New Job Card
        </Link>
      </div>

      {/* Stats */}
      {stats.loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[...Array(4)].map((_, i) => <div key={i} className="stat-card flex items-center justify-center h-28"><LoadingSpinner /></div>)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="Inquiries Today" value={s.inquiries_today ?? 0} subtitle="vs 8 yesterday" icon={MessageSquare} color="blue" trend="up" trendValue={12} />
          <StatCard title="Balance Amount" value={`₹${((s.balance_amount ?? 0) / 1000).toFixed(0)}K`} subtitle="Pending from customers" icon={DollarSign} color="orange" trend="down" trendValue={3} />
          <StatCard title="Active Jobs" value={s.active_jobs ?? 0} subtitle="In workshop right now" icon={Wrench} color="red" trend="up" trendValue={5} />
          <StatCard title="Completed Services" value={s.completed_services ?? 0} subtitle="This month" icon={CheckCircle} color="green" trend="up" trendValue={18} />
        </div>
      )}

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Balance Accounts */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">Balance Accounts</h2>
              <p className="text-xs text-gray-400 mt-0.5">Customers with pending payments</p>
            </div>
            <Link to="/invoice" className="text-xs text-primary-600 hover:underline flex items-center gap-1 font-medium">
              View all <ArrowRight size={12} />
            </Link>
          </div>

          <div className="flex gap-2 mb-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search by name, phone, vehicle..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="input-field pl-3 pr-3 py-1.5 text-xs"
              />
            </div>
            <select value={filterBy} onChange={e => setFilterBy(e.target.value)} className="input-field w-auto text-xs py-1.5 cursor-pointer">
              <option value="all">All Amounts</option>
              <option value="high">High (&gt;20K)</option>
              <option value="low">Low (&lt;=20K)</option>
            </select>
          </div>

          {balanceAccounts.loading ? (
            <LoadingSpinner fullPage />
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {filteredAccounts.length === 0 && (
                <p className="text-xs text-gray-400 text-center py-8">No accounts found</p>
              )}
              {filteredAccounts.map(acc => (
                <BalanceAccountRow key={acc.id} account={acc} />
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <div className="card">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Quick Overview</h2>
            <div className="space-y-3">
              {[
                { label: 'Total Customers', value: s.total_customers ?? 0, icon: Users, color: 'text-blue-500' },
                { label: 'Pending Invoices', value: s.pending_invoices ?? 0, icon: DollarSign, color: 'text-orange-500' },
                { label: 'Vehicles Today', value: 6, icon: Car, color: 'text-green-500' },
                { label: 'Revenue (Month)', value: '₹1.8L', icon: TrendingUp, color: 'text-primary-500' },
              ].map(item => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className={item.color} />
                      <span className="text-xs text-gray-600">{item.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-800">{item.value}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-900">Recent Jobs</h2>
              <Link to="/job-cards" className="text-xs text-primary-600 hover:underline font-medium">View all</Link>
            </div>
            {recentJobs.loading ? <LoadingSpinner fullPage /> : (
              <div className="space-y-2.5">
                {(recentJobs.data || []).map(job => (
                  <RecentJobRow key={job.id} job={job} statusBadge={STATUS_BADGE} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Today's appointments */}
      <div className="mt-5 card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Today's Appointments</h2>
            <p className="text-xs text-gray-400 mt-0.5">Scheduled for {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}</p>
          </div>
          <Link to="/appointments" className="btn-secondary text-xs py-1.5 flex items-center gap-1">
            <Clock size={13} /> View Schedule
          </Link>
        </div>
        {todayAppointments.loading ? <LoadingSpinner fullPage /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(todayAppointments.data || []).map(appt => (
              <AppointmentSlot key={appt.id} appt={appt} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Reusable sub-components ──────────────────────────────────────────────────

function BalanceAccountRow({ account }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 hover:border-primary-100 transition-all cursor-pointer">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
          {account.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{account.name}</p>
          <p className="text-xs text-gray-400">{account.phone}{account.vehicle ? ` · ${account.vehicle}` : ''}</p>
        </div>
      </div>
      <div className="text-right flex-shrink-0 ml-3">
        <p className="text-sm font-bold text-primary-600">₹{(account.pendingAmount || account.pending_amount || 0).toLocaleString('en-IN')}</p>
        <p className="text-xs text-gray-400">{account.invoiceCount || account.invoice_count || 0} invoice(s)</p>
      </div>
    </div>
  )
}

function RecentJobRow({ job, statusBadge }) {
  return (
    <div className="border-b border-gray-50 pb-2.5 last:border-0 last:pb-0">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gray-800 truncate">{job.customer}</p>
          <p className="text-xs text-gray-400 truncate">{job.service}</p>
          <p className="text-xs text-gray-400">{job.id} · {job.vehicle}</p>
        </div>
        <span className={`badge ${statusBadge[job.status] || 'badge-info'} flex-shrink-0`}>{job.status}</span>
      </div>
    </div>
  )
}

function AppointmentSlot({ appt }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
      <div className="text-center flex-shrink-0">
        <p className="text-xs font-bold text-primary-600">{appt.time}</p>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-800 truncate">{appt.customer}</p>
        <p className="text-xs text-gray-500 truncate">{appt.service}</p>
        <p className="text-xs text-gray-400">{appt.vehicle}</p>
      </div>
    </div>
  )
}
