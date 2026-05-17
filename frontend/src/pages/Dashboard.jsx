import React, { useState, useEffect } from 'react'
import { MessageSquare, DollarSign, Wrench, CheckCircle, Clock, Car, Users, TrendingUp, Plus, ArrowRight } from 'lucide-react'
import StatCard from '../components/StatCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { dashboardAPI } from '../services/api'
import { Link } from 'react-router-dom'

const mockStats = {
  inquiries_today: 12,
  balance_amount: 284500,
  active_jobs: 8,
  completed_services: 47,
  total_customers: 342,
  pending_invoices: 15,
}

const mockBalanceAccounts = [
  { id: 1, name: 'Rahul Sharma', phone: '9876543210', invoiceCount: 3, pendingAmount: 12500, lastService: '2024-03-15', vehicle: 'Honda City' },
  { id: 2, name: 'Priya Mehta', phone: '9845123456', invoiceCount: 1, pendingAmount: 8200, lastService: '2024-03-14', vehicle: 'Maruti Swift' },
  { id: 3, name: 'Anil Kumar', phone: '9712345678', invoiceCount: 2, pendingAmount: 24000, lastService: '2024-03-13', vehicle: 'Toyota Fortuner' },
  { id: 4, name: 'Sunita Patel', phone: '9823456789', invoiceCount: 4, pendingAmount: 6750, lastService: '2024-03-12', vehicle: 'Hyundai Creta' },
  { id: 5, name: 'Deepak Singh', phone: '9934567890', invoiceCount: 2, pendingAmount: 31200, lastService: '2024-03-11', vehicle: 'Ford Endeavour' },
  { id: 6, name: 'Meena Reddy', phone: '9654321098', invoiceCount: 1, pendingAmount: 4500, lastService: '2024-03-10', vehicle: 'Tata Nexon' },
]

const recentJobs = [
  { id: 'JC-0048', customer: 'Rahul Sharma', vehicle: 'MH01 AB1234', service: 'Full Service + AC Repair', status: 'In Progress', tech: 'Ramesh K.' },
  { id: 'JC-0047', customer: 'Sunita Patel', vehicle: 'MH02 CD5678', service: 'Oil Change + Wheel Alignment', status: 'Completed', tech: 'Suresh P.' },
  { id: 'JC-0046', customer: 'Anil Kumar', vehicle: 'MH03 EF9012', service: 'Brake Pad Replacement', status: 'Waiting', tech: 'Vijay M.' },
  { id: 'JC-0045', customer: 'Priya Mehta', vehicle: 'MH04 GH3456', service: 'Battery Replacement', status: 'Completed', tech: 'Ramesh K.' },
]

const statusColor = {
  'In Progress': 'badge-info',
  'Completed': 'badge-success',
  'Waiting': 'badge-warning',
}

export default function Dashboard() {
  const [stats, setStats] = useState(mockStats)
  const [balanceAccounts, setBalanceAccounts] = useState(mockBalanceAccounts)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterBy, setFilterBy] = useState('all')

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true)
      try {
        const data = await dashboardAPI.getStats()
        if (data) setStats(data)
      } catch {
        // fallback to mock
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const filtered = balanceAccounts.filter(acc => {
    const q = searchQuery.toLowerCase()
    const matchSearch = acc.name.toLowerCase().includes(q) || acc.phone.includes(q) || acc.vehicle.toLowerCase().includes(q)
    if (filterBy === 'high') return matchSearch && acc.pendingAmount > 20000
    if (filterBy === 'low') return matchSearch && acc.pendingAmount <= 20000
    return matchSearch
  })

  return (
    <div className="page-enter">
      {/* Welcome */}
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
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Inquiries Today" value={stats.inquiries_today} subtitle="vs 8 yesterday" icon={MessageSquare} color="blue" trend="up" trendValue={12} />
        <StatCard title="Balance Amount" value={`₹${(stats.balance_amount / 1000).toFixed(0)}K`} subtitle="Pending from customers" icon={DollarSign} color="orange" trend="down" trendValue={3} />
        <StatCard title="Active Jobs" value={stats.active_jobs} subtitle="In workshop right now" icon={Wrench} color="red" trend="up" trendValue={5} />
        <StatCard title="Completed Services" value={stats.completed_services} subtitle="This month" icon={CheckCircle} color="green" trend="up" trendValue={18} />
      </div>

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

          {/* Filters */}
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
            <select
              value={filterBy}
              onChange={e => setFilterBy(e.target.value)}
              className="input-field w-auto text-xs py-1.5 cursor-pointer"
            >
              <option value="all">All Amounts</option>
              <option value="high">High (&gt;20K)</option>
              <option value="low">Low (&lt;=20K)</option>
            </select>
          </div>

          {/* Customer list */}
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {filtered.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-8">No accounts found</p>
            )}
            {filtered.map(acc => (
              <div key={acc.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 hover:border-primary-100 transition-all cursor-pointer group">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {acc.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{acc.name}</p>
                    <p className="text-xs text-gray-400">{acc.phone} · {acc.vehicle}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-3">
                  <p className="text-sm font-bold text-primary-600">₹{acc.pendingAmount.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-gray-400">{acc.invoiceCount} invoice{acc.invoiceCount > 1 ? 's' : ''}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side */}
        <div className="space-y-5">
          {/* Quick stats */}
          <div className="card">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Quick Overview</h2>
            <div className="space-y-3">
              {[
                { label: 'Total Customers', value: stats.total_customers, icon: Users, color: 'text-blue-500' },
                { label: 'Pending Invoices', value: stats.pending_invoices, icon: DollarSign, color: 'text-orange-500' },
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

          {/* Recent jobs */}
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-900">Recent Jobs</h2>
              <Link to="/job-cards" className="text-xs text-primary-600 hover:underline font-medium">View all</Link>
            </div>
            <div className="space-y-2.5">
              {recentJobs.map(job => (
                <div key={job.id} className="border-b border-gray-50 pb-2.5 last:border-0 last:pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-800 truncate">{job.customer}</p>
                      <p className="text-xs text-gray-400 truncate">{job.service}</p>
                      <p className="text-xs text-gray-400">{job.id} · {job.vehicle}</p>
                    </div>
                    <span className={`badge ${statusColor[job.status]} flex-shrink-0`}>{job.status}</span>
                  </div>
                </div>
              ))}
            </div>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { time: '09:00 AM', customer: 'Vikram Nair', service: 'Full Service', vehicle: 'KA01 MN2345' },
            { time: '11:00 AM', customer: 'Sonal Gupta', service: 'AC Repair', vehicle: 'MH02 PQ6789' },
            { time: '02:00 PM', customer: 'Arjun Verma', service: 'Denting & Painting', vehicle: 'TN03 RS0123' },
            { time: '04:30 PM', customer: 'Kavya Iyer', service: 'Wheel Alignment', vehicle: 'AP04 UV4567' },
          ].map(appt => (
            <div key={appt.time} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
              <div className="text-center flex-shrink-0">
                <p className="text-xs font-bold text-primary-600">{appt.time}</p>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-800 truncate">{appt.customer}</p>
                <p className="text-xs text-gray-500 truncate">{appt.service}</p>
                <p className="text-xs text-gray-400">{appt.vehicle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
