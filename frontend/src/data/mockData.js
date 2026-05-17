// Central mock data store — used as fallback when API is unavailable.
// When FastAPI connects to MySQL, the backend returns real DB records
// through the same endpoints. The frontend never needs to change.

export const MOCK_DASHBOARD_STATS = {
  inquiries_today: 12,
  balance_amount: 284500,
  active_jobs: 8,
  completed_services: 47,
  total_customers: 342,
  pending_invoices: 15,
}

export const MOCK_BALANCE_ACCOUNTS = [
  { id: 1, name: 'Rahul Sharma', phone: '9876543210', invoiceCount: 3, pendingAmount: 12500, vehicle: 'Honda City' },
  { id: 2, name: 'Priya Mehta', phone: '9845123456', invoiceCount: 1, pendingAmount: 8200, vehicle: 'Maruti Swift' },
  { id: 3, name: 'Anil Kumar', phone: '9712345678', invoiceCount: 2, pendingAmount: 24000, vehicle: 'Toyota Fortuner' },
  { id: 4, name: 'Sunita Patel', phone: '9823456789', invoiceCount: 4, pendingAmount: 6750, vehicle: 'Hyundai Creta' },
  { id: 5, name: 'Deepak Singh', phone: '9934567890', invoiceCount: 2, pendingAmount: 31200, vehicle: 'Ford Endeavour' },
  { id: 6, name: 'Meena Reddy', phone: '9654321098', invoiceCount: 1, pendingAmount: 4500, vehicle: 'Tata Nexon' },
]

export const MOCK_RECENT_JOBS = [
  { id: 'JC-0048', customer: 'Rahul Sharma', vehicle: 'MH01 AB1234', service: 'Full Service + AC Repair', status: 'In Progress', tech: 'Ramesh K.' },
  { id: 'JC-0047', customer: 'Sunita Patel', vehicle: 'MH02 CD5678', service: 'Oil Change + Wheel Alignment', status: 'Completed', tech: 'Suresh P.' },
  { id: 'JC-0046', customer: 'Anil Kumar', vehicle: 'MH03 EF9012', service: 'Brake Pad Replacement', status: 'Waiting', tech: 'Vijay M.' },
  { id: 'JC-0045', customer: 'Priya Mehta', vehicle: 'MH04 GH3456', service: 'Battery Replacement', status: 'Completed', tech: 'Ramesh K.' },
]

export const MOCK_TODAY_APPOINTMENTS = [
  { id: 1, time: '09:00 AM', customer: 'Vikram Nair', service: 'Full Service', vehicle: 'KA01 MN2345' },
  { id: 2, time: '11:00 AM', customer: 'Sonal Gupta', service: 'AC Repair', vehicle: 'MH02 PQ6789' },
  { id: 3, time: '02:00 PM', customer: 'Arjun Verma', service: 'Denting & Painting', vehicle: 'TN03 RS0123' },
  { id: 4, time: '04:30 PM', customer: 'Kavya Iyer', service: 'Wheel Alignment', vehicle: 'AP04 UV4567' },
]

export const MOCK_CUSTOMERS = [
  { id: 1, name: 'Rahul Sharma', phone: '9876543210', email: 'rahul@email.com', vehicle: 'Honda City', reg_no: 'MH01 AB1234', total_jobs: 5, last_visit: '2024-03-15', status: 'Active', total_spend: 42500 },
  { id: 2, name: 'Priya Mehta', phone: '9845123456', email: 'priya@email.com', vehicle: 'Maruti Swift', reg_no: 'MH02 CD5678', total_jobs: 2, last_visit: '2024-03-14', status: 'Active', total_spend: 15200 },
  { id: 3, name: 'Anil Kumar', phone: '9712345678', email: 'anil@email.com', vehicle: 'Toyota Fortuner', reg_no: 'MH03 EF9012', total_jobs: 8, last_visit: '2024-03-10', status: 'Active', total_spend: 98000 },
  { id: 4, name: 'Sunita Patel', phone: '9823456789', email: 'sunita@email.com', vehicle: 'Hyundai Creta', reg_no: 'MH04 GH3456', total_jobs: 3, last_visit: '2024-03-08', status: 'Inactive', total_spend: 28600 },
  { id: 5, name: 'Deepak Singh', phone: '9934567890', email: 'deepak@email.com', vehicle: 'Ford Endeavour', reg_no: 'MH05 IJ7890', total_jobs: 6, last_visit: '2024-02-28', status: 'Active', total_spend: 76400 },
  { id: 6, name: 'Meena Reddy', phone: '9654321098', email: 'meena@email.com', vehicle: 'Tata Nexon', reg_no: 'TN01 KL1234', total_jobs: 1, last_visit: '2024-02-15', status: 'Active', total_spend: 8900 },
]

export const MOCK_JOB_CARDS = [
  { id: 'JC-0048', customer: 'Rahul Sharma', phone: '9876543210', vehicle: 'Honda City', reg_no: 'MH01 AB1234', service: 'Full Service + AC Repair', technician: 'Ramesh Kumar', status: 'In Progress', date: '2024-03-15', estimate: 8500, priority: 'High' },
  { id: 'JC-0047', customer: 'Sunita Patel', phone: '9823456789', vehicle: 'Hyundai Creta', reg_no: 'MH04 GH3456', service: 'Oil Change + Wheel Alignment', technician: 'Suresh Patil', status: 'Completed', date: '2024-03-14', estimate: 3200, priority: 'Normal' },
  { id: 'JC-0046', customer: 'Anil Kumar', phone: '9712345678', vehicle: 'Toyota Fortuner', reg_no: 'MH03 EF9012', service: 'Brake Pad Replacement', technician: 'Vijay More', status: 'Waiting', date: '2024-03-14', estimate: 4500, priority: 'Urgent' },
  { id: 'JC-0045', customer: 'Priya Mehta', phone: '9845123456', vehicle: 'Maruti Swift', reg_no: 'MH02 CD5678', service: 'Battery Replacement', technician: 'Ramesh Kumar', status: 'Completed', date: '2024-03-13', estimate: 6500, priority: 'Normal' },
  { id: 'JC-0044', customer: 'Deepak Singh', phone: '9934567890', vehicle: 'Ford Endeavour', reg_no: 'MH05 IJ7890', service: 'Denting & Painting', technician: 'Ajay Yadav', status: 'In Progress', date: '2024-03-12', estimate: 18000, priority: 'Normal' },
]

export const MOCK_INVOICES = [
  { id: 'INV-0045', job_id: 'JC-0047', customer: 'Sunita Patel', phone: '9823456789', services: 'Oil Change + Wheel Alignment', amount: 3200, paid: 3200, pending: 0, date: '2024-03-14', status: 'Paid' },
  { id: 'INV-0044', job_id: 'JC-0045', customer: 'Priya Mehta', phone: '9845123456', services: 'Battery Replacement', amount: 6500, paid: 0, pending: 6500, date: '2024-03-13', status: 'Pending' },
  { id: 'INV-0043', job_id: 'JC-0043', customer: 'Meena Reddy', phone: '9654321098', services: 'Tyre Rotation + Balancing', amount: 1800, paid: 1800, pending: 0, date: '2024-03-11', status: 'Paid' },
  { id: 'INV-0042', job_id: 'JC-0041', customer: 'Rahul Sharma', phone: '9876543210', services: 'AC Service + Gas Refill', amount: 4500, paid: 2000, pending: 2500, date: '2024-03-08', status: 'Partial' },
  { id: 'INV-0041', job_id: 'JC-0039', customer: 'Anil Kumar', phone: '9712345678', services: 'Full Service + Brake Job', amount: 12000, paid: 0, pending: 12000, date: '2024-03-05', status: 'Pending' },
]

export const MOCK_TECHNICIANS = [
  { id: 1, name: 'Ramesh Kumar', phone: '9876501234', specialization: 'Engine & AC', experience: '8 years', active_jobs: 2, completed_jobs: 156, rating: 4.8, status: 'Available' },
  { id: 2, name: 'Suresh Patil', phone: '9845678901', specialization: 'Electrical & Suspension', experience: '6 years', active_jobs: 1, completed_jobs: 124, rating: 4.6, status: 'Busy' },
  { id: 3, name: 'Vijay More', phone: '9712309876', specialization: 'Brakes & Tyres', experience: '5 years', active_jobs: 1, completed_jobs: 98, rating: 4.5, status: 'Busy' },
  { id: 4, name: 'Ajay Yadav', phone: '9823456012', specialization: 'Denting & Painting', experience: '10 years', active_jobs: 1, completed_jobs: 203, rating: 4.9, status: 'Busy' },
  { id: 5, name: 'Mohan Joshi', phone: '9934509876', specialization: 'General Service', experience: '4 years', active_jobs: 0, completed_jobs: 67, rating: 4.3, status: 'Available' },
  { id: 6, name: 'Kishore Nair', phone: '9654312345', specialization: 'Transmission & Clutch', experience: '7 years', active_jobs: 0, completed_jobs: 142, rating: 4.7, status: 'Off Duty' },
]

export const MOCK_APPOINTMENTS = [
  { id: 1, customer: 'Vikram Nair', phone: '9876501111', vehicle: 'Skoda Octavia', reg_no: 'KA01 MN2345', service: 'Full Service', date: '2024-03-17', time: '09:00 AM', technician: 'Ramesh Kumar', status: 'Confirmed' },
  { id: 2, customer: 'Sonal Gupta', phone: '9845112222', vehicle: 'Honda Jazz', reg_no: 'MH02 PQ6789', service: 'AC Repair', date: '2024-03-17', time: '11:00 AM', technician: 'Suresh Patil', status: 'Confirmed' },
  { id: 3, customer: 'Arjun Verma', phone: '9712233333', vehicle: 'Renault Duster', reg_no: 'TN03 RS0123', service: 'Denting & Painting', date: '2024-03-17', time: '02:00 PM', technician: 'Ajay Yadav', status: 'Pending' },
  { id: 4, customer: 'Kavya Iyer', phone: '9823344444', vehicle: 'Mahindra XUV500', reg_no: 'AP04 UV4567', service: 'Wheel Alignment', date: '2024-03-17', time: '04:30 PM', technician: 'Vijay More', status: 'Confirmed' },
  { id: 5, customer: 'Ravi Pillai', phone: '9934455555', vehicle: 'Kia Seltos', reg_no: 'KL05 WX7890', service: 'Oil Change + Filter', date: '2024-03-18', time: '10:00 AM', technician: 'Mohan Joshi', status: 'Pending' },
]

export const MOCK_INQUIRIES = [
  { id: 'INQ-730488209', customerName: 'Swarup Katargunde', phone: '9819605020', email: 'N/A', notes: '"Morel Dapping sheet for bonet"', priority: 'High', status: 'Inquired', service: 'Denting & Painting', date: '2026-05-17' },
  { id: 'INQ-866839945', customerName: 'Hemant Patole', phone: '9930246555', email: 'N/A', notes: '"Innova tail light isse"', priority: 'Medium', status: 'Inquired', service: 'Electrical', date: '2026-05-12' },
  { id: 'INQ-123456001', customerName: 'Rajesh Verma', phone: '9876500001', email: 'rajesh@email.com', notes: '"Interested in full service package for Honda Amaze 2020"', priority: 'Low', status: 'Inquired', service: 'Full Service', date: '2026-05-10' },
  { id: 'INQ-123456002', customerName: 'Kavitha Nair', phone: '9845600002', email: 'kavitha@email.com', notes: '"AC not cooling properly, need diagnosis and repair quote"', priority: 'High', status: 'Contacted', service: 'AC Repair', date: '2026-05-08' },
]

export const MOCK_EXPENSES = [
  { id: 1, description: 'Spare parts purchase - Shree Auto Parts', category: 'Parts & Materials', amount: 45000, date: '2024-03-15', paid_by: 'UPI', vendor: 'Shree Auto Parts', status: 'Paid' },
  { id: 2, description: 'Electricity bill - March 2024', category: 'Utilities', amount: 8500, date: '2024-03-14', paid_by: 'Net Banking', vendor: 'MSEB', status: 'Paid' },
  { id: 3, description: 'Tyre stock purchase', category: 'Parts & Materials', amount: 28000, date: '2024-03-12', paid_by: 'Cheque', vendor: 'Mumbai Tyres Hub', status: 'Pending' },
  { id: 4, description: 'Staff salaries - March 2024', category: 'Salaries', amount: 95000, date: '2024-03-10', paid_by: 'NEFT', vendor: '-', status: 'Paid' },
  { id: 5, description: 'Workshop equipment maintenance', category: 'Maintenance', amount: 12000, date: '2024-03-08', paid_by: 'Cash', vendor: 'Toolmaster Pvt Ltd', status: 'Paid' },
]

export const MOCK_VENDORS = [
  { id: 1, name: 'Shree Auto Parts', contact: 'Ramesh Gupta', phone: '9876511111', email: 'shree@autoparts.com', category: 'Spare Parts', payment_terms: 'Net 30', outstanding_amount: 45000, rating: 4.5, status: 'Active' },
  { id: 2, name: 'Mumbai Tyres Hub', contact: 'Suresh Shah', phone: '9845622222', email: 'info@mumbaitures.com', category: 'Tyres & Wheels', payment_terms: 'Immediate', outstanding_amount: 18000, rating: 4.8, status: 'Active' },
  { id: 3, name: 'Ganesh Lubricants', contact: 'Ganesh Patil', phone: '9712733333', email: 'ganesh@lubes.com', category: 'Lubricants & Fluids', payment_terms: 'Net 15', outstanding_amount: 9200, rating: 4.2, status: 'Active' },
  { id: 4, name: 'Omega Auto Electronics', contact: 'Vijay Mehta', phone: '9823844444', email: 'omega@electronics.com', category: 'Electrical Parts', payment_terms: 'Net 30', outstanding_amount: 0, rating: 4.6, status: 'Inactive' },
]

export const MOCK_TICKETS = [
  { id: 'TKT-001', title: 'Customer complaint - delayed service', customer: 'Rahul Sharma', priority: 'High', status: 'Open', date: '2024-03-15', assigned_to: 'Admin', description: 'Customer says his Honda City service is taking longer than promised' },
  { id: 'TKT-002', title: 'Warranty claim on brake pads', customer: 'Anil Kumar', priority: 'Normal', status: 'In Progress', date: '2024-03-14', assigned_to: 'Ramesh Kumar', description: 'Brake pads replaced 3 months ago, claim they are worn out prematurely' },
  { id: 'TKT-003', title: 'Invoice discrepancy - overcharged', customer: 'Priya Mehta', priority: 'High', status: 'Resolved', date: '2024-03-13', assigned_to: 'Admin', description: 'Customer says she was charged for service not performed' },
  { id: 'TKT-004', title: 'AC still not working post repair', customer: 'Deepak Singh', priority: 'Urgent', status: 'Open', date: '2024-03-12', assigned_to: 'Suresh Patil', description: 'AC was repaired 1 week ago, same issue has returned' },
]

export const MOCK_WARRANTIES = [
  { id: 'WC-001', customer: 'Rahul Sharma', vehicle: 'Honda City · MH01AB1234', service: 'Brake Pad Replacement', technician_name: 'Ramesh Kumar', service_date: '2023-12-15', expiry_date: '2024-12-15', status: 'Active', claim_status: null },
  { id: 'WC-002', customer: 'Anil Kumar', vehicle: 'Toyota Fortuner · MH03EF9012', service: 'Engine Overhaul', technician_name: 'Vijay More', service_date: '2024-01-10', expiry_date: '2025-01-10', status: 'Active', claim_status: 'Claim Filed' },
  { id: 'WC-003', customer: 'Sunita Patel', vehicle: 'Hyundai Creta · MH04GH3456', service: 'AC Compressor Replacement', technician_name: 'Suresh Patil', service_date: '2023-06-20', expiry_date: '2024-06-20', status: 'Expired', claim_status: null },
  { id: 'WC-004', customer: 'Deepak Singh', vehicle: 'Ford Endeavour · MH05IJ7890', service: 'Suspension Overhaul', technician_name: 'Ramesh Kumar', service_date: '2024-02-28', expiry_date: '2025-02-28', status: 'Active', claim_status: null },
]

export const MOCK_OLD_CUSTOMERS = [
  { id: 1, name: 'Govind Rao', phone: '9876512345', vehicle: 'Maruti 800', reg_no: 'MH01 OLD001', last_visit: '2022-05-10', total_visits: 12, total_spend: 34500 },
  { id: 2, name: 'Nalini Joshi', phone: '9845623456', vehicle: 'Hyundai Santro', reg_no: 'MH02 OLD002', last_visit: '2023-01-20', total_visits: 7, total_spend: 18200 },
  { id: 3, name: 'Prakash Desai', phone: '9712734567', vehicle: 'Tata Indica', reg_no: 'MH03 OLD003', last_visit: '2022-11-05', total_visits: 15, total_spend: 52000 },
  { id: 4, name: 'Suman Iyer', phone: '9823845678', vehicle: 'Mahindra Scorpio', reg_no: 'MH04 OLD004', last_visit: '2023-03-12', total_visits: 4, total_spend: 28600 },
]

export const MOCK_ANALYTICS = {
  monthly_revenue: [120000, 145000, 98000, 167000, 152000, 185000],
  months: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  service_breakdown: [
    { service: 'Full Service', count: 45, revenue: 189000 },
    { service: 'Repair & Diagnostics', count: 32, revenue: 134400 },
    { service: 'Denting & Painting', count: 18, revenue: 162000 },
    { service: 'Oil & Filter Change', count: 67, revenue: 87100 },
    { service: 'Tyre Services', count: 29, revenue: 52200 },
    { service: 'AC Service', count: 24, revenue: 72000 },
  ],
  top_technicians: [
    { name: 'Ajay Yadav', jobs: 52, revenue: 312000, rating: 4.9 },
    { name: 'Ramesh Kumar', jobs: 48, revenue: 249600, rating: 4.8 },
    { name: 'Kishore Nair', jobs: 41, revenue: 213200, rating: 4.7 },
    { name: 'Suresh Patil', jobs: 38, revenue: 172900, rating: 4.6 },
  ],
  summary: { revenue: 185000, total_jobs: 215, new_customers: 34, avg_job_value: 4200, revenue_change: 18, jobs_change: 12, customers_change: 8, avg_change: -3 },
}
