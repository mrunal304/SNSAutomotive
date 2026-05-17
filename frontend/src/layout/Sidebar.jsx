import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, MessageSquare, ClipboardList, PlusSquare,
  Users, FileText, Wrench, Calendar, Ticket, UserCheck,
  BookOpen, Truck, DollarSign, BarChart2, Shield, Settings,
  ChevronLeft, ChevronRight, Car
} from 'lucide-react'

const menuItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/inquiry', icon: MessageSquare, label: 'Inquiry' },
  { path: '/job-cards', icon: ClipboardList, label: 'Job Cards' },
  { path: '/add-job', icon: PlusSquare, label: 'Add Job' },
  { path: '/customers', icon: Users, label: 'Customers' },
  { path: '/invoice', icon: FileText, label: 'Invoice' },
  { path: '/technicians', icon: Wrench, label: 'Technicians' },
  { path: '/appointments', icon: Calendar, label: 'Appointment' },
  { path: '/tickets', icon: Ticket, label: 'Tickets' },
  { path: '/old-customers', icon: UserCheck, label: 'Old Customers' },
  { path: '/masters', icon: BookOpen, label: 'Masters' },
  { path: '/vendor-management', icon: Truck, label: 'Vendor Management' },
  { path: '/expenses', icon: DollarSign, label: 'Expenses' },
  { path: '/analytics', icon: BarChart2, label: 'Analytics' },
  { path: '/warranty', icon: Shield, label: 'Warranty' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-white border-r border-gray-100 z-30
          flex flex-col transition-all duration-300 shadow-lg
          ${collapsed ? 'w-16' : 'w-60'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center gap-2.5 px-4 py-4 border-b border-gray-100 ${collapsed ? 'justify-center' : ''}`}>
          <div className="flex-shrink-0 w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shadow-sm">
            <Car size={16} className="text-white" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm font-bold text-gray-900 leading-tight">SNS Automotive</p>
              <p className="text-xs text-gray-400">Service Center CRM</p>
            </div>
          )}
        </div>

        {/* Collapse button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-16 w-6 h-6 bg-white border border-gray-200 rounded-full items-center justify-center shadow-sm hover:bg-gray-50 transition-colors z-40"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onMobileClose}
                className={({ isActive }) =>
                  `sidebar-item ${isActive ? 'active' : 'text-gray-600'} ${collapsed ? 'justify-center px-2' : ''}`
                }
                title={collapsed ? item.label : ''}
              >
                <Icon size={18} className="flex-shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            )
          })}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-xs font-bold flex-shrink-0">
                A
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-800 truncate">Admin User</p>
                <p className="text-xs text-gray-400 truncate">admin@snsauto.com</p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
