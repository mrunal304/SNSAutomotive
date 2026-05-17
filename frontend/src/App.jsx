import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout/Layout'
import Dashboard from './pages/Dashboard'
import Inquiry from './pages/Inquiry'
import JobCards from './pages/JobCards'
import AddJob from './pages/AddJob'
import Customers from './pages/Customers'
import Invoice from './pages/Invoice'
import Technicians from './pages/Technicians'
import Appointments from './pages/Appointments'
import Tickets from './pages/Tickets'
import OldCustomers from './pages/OldCustomers'
import Masters from './pages/Masters'
import VendorManagement from './pages/VendorManagement'
import Expenses from './pages/Expenses'
import Analytics from './pages/Analytics'
import Warranty from './pages/Warranty'
import Settings from './pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="inquiry" element={<Inquiry />} />
          <Route path="job-cards" element={<JobCards />} />
          <Route path="add-job" element={<AddJob />} />
          <Route path="customers" element={<Customers />} />
          <Route path="invoice" element={<Invoice />} />
          <Route path="technicians" element={<Technicians />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="tickets" element={<Tickets />} />
          <Route path="old-customers" element={<OldCustomers />} />
          <Route path="masters" element={<Masters />} />
          <Route path="vendor-management" element={<VendorManagement />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="warranty" element={<Warranty />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
