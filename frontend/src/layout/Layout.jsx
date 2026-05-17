import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <Navbar onMobileMenuToggle={() => setMobileOpen(!mobileOpen)} />
      <main className="lg:ml-60 pt-14 min-h-screen transition-all duration-300">
        <div className="p-5 md:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
