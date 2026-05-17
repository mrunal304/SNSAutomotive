from datetime import date, datetime

CUSTOMERS = [
    {"id": 1, "name": "Rahul Sharma", "phone": "9876543210", "email": "rahul@email.com", "vehicle": "Honda City", "reg_no": "MH01 AB1234", "total_jobs": 5, "last_visit": "2024-03-15", "status": "Active", "total_spend": 42500},
    {"id": 2, "name": "Priya Mehta", "phone": "9845123456", "email": "priya@email.com", "vehicle": "Maruti Swift", "reg_no": "MH02 CD5678", "total_jobs": 2, "last_visit": "2024-03-14", "status": "Active", "total_spend": 15200},
    {"id": 3, "name": "Anil Kumar", "phone": "9712345678", "email": "anil@email.com", "vehicle": "Toyota Fortuner", "reg_no": "MH03 EF9012", "total_jobs": 8, "last_visit": "2024-03-10", "status": "Active", "total_spend": 98000},
    {"id": 4, "name": "Sunita Patel", "phone": "9823456789", "email": "sunita@email.com", "vehicle": "Hyundai Creta", "reg_no": "MH04 GH3456", "total_jobs": 3, "last_visit": "2024-03-08", "status": "Inactive", "total_spend": 28600},
    {"id": 5, "name": "Deepak Singh", "phone": "9934567890", "email": "deepak@email.com", "vehicle": "Ford Endeavour", "reg_no": "MH05 IJ7890", "total_jobs": 6, "last_visit": "2024-02-28", "status": "Active", "total_spend": 76400},
    {"id": 6, "name": "Meena Reddy", "phone": "9654321098", "email": "meena@email.com", "vehicle": "Tata Nexon", "reg_no": "TN01 KL1234", "total_jobs": 1, "last_visit": "2024-02-15", "status": "Active", "total_spend": 8900},
]

INVOICES = [
    {"id": "INV-0045", "job_id": "JC-0047", "customer_id": 4, "customer": "Sunita Patel", "services": "Oil Change + Wheel Alignment", "amount": 3200, "paid": 3200, "pending": 0, "date": "2024-03-14", "status": "Paid"},
    {"id": "INV-0044", "job_id": "JC-0045", "customer_id": 2, "customer": "Priya Mehta", "services": "Battery Replacement", "amount": 6500, "paid": 0, "pending": 6500, "date": "2024-03-13", "status": "Pending"},
    {"id": "INV-0043", "job_id": "JC-0043", "customer_id": 6, "customer": "Meena Reddy", "services": "Tyre Rotation + Balancing", "amount": 1800, "paid": 1800, "pending": 0, "date": "2024-03-11", "status": "Paid"},
    {"id": "INV-0042", "job_id": "JC-0041", "customer_id": 1, "customer": "Rahul Sharma", "services": "AC Service + Gas Refill", "amount": 4500, "paid": 2000, "pending": 2500, "date": "2024-03-08", "status": "Partial"},
    {"id": "INV-0041", "job_id": "JC-0039", "customer_id": 3, "customer": "Anil Kumar", "services": "Full Service + Brake Job", "amount": 12000, "paid": 0, "pending": 12000, "date": "2024-03-05", "status": "Pending"},
]

APPOINTMENTS = [
    {"id": 1, "customer": "Vikram Nair", "phone": "9876501111", "vehicle": "Skoda Octavia", "reg_no": "KA01 MN2345", "service": "Full Service", "date": "2024-03-17", "time": "09:00 AM", "technician": "Ramesh Kumar", "status": "Confirmed"},
    {"id": 2, "customer": "Sonal Gupta", "phone": "9845112222", "vehicle": "Honda Jazz", "reg_no": "MH02 PQ6789", "service": "AC Repair", "date": "2024-03-17", "time": "11:00 AM", "technician": "Suresh Patil", "status": "Confirmed"},
    {"id": 3, "customer": "Arjun Verma", "phone": "9712233333", "vehicle": "Renault Duster", "reg_no": "TN03 RS0123", "service": "Denting & Painting", "date": "2024-03-17", "time": "02:00 PM", "technician": "Ajay Yadav", "status": "Pending"},
    {"id": 4, "customer": "Kavya Iyer", "phone": "9823344444", "vehicle": "Mahindra XUV500", "reg_no": "AP04 UV4567", "service": "Wheel Alignment", "date": "2024-03-17", "time": "04:30 PM", "technician": "Vijay More", "status": "Confirmed"},
]

TECHNICIANS = [
    {"id": 1, "name": "Ramesh Kumar", "phone": "9876501234", "specialization": "Engine & AC", "experience": "8 years", "active_jobs": 2, "completed_jobs": 156, "rating": 4.8, "status": "Available"},
    {"id": 2, "name": "Suresh Patil", "phone": "9845678901", "specialization": "Electrical & Suspension", "experience": "6 years", "active_jobs": 1, "completed_jobs": 124, "rating": 4.6, "status": "Busy"},
    {"id": 3, "name": "Vijay More", "phone": "9712309876", "specialization": "Brakes & Tyres", "experience": "5 years", "active_jobs": 1, "completed_jobs": 98, "rating": 4.5, "status": "Busy"},
    {"id": 4, "name": "Ajay Yadav", "phone": "9823456012", "specialization": "Denting & Painting", "experience": "10 years", "active_jobs": 1, "completed_jobs": 203, "rating": 4.9, "status": "Busy"},
    {"id": 5, "name": "Mohan Joshi", "phone": "9934509876", "specialization": "General Service", "experience": "4 years", "active_jobs": 0, "completed_jobs": 67, "rating": 4.3, "status": "Available"},
]

JOB_CARDS = [
    {"id": "JC-0048", "customer": "Rahul Sharma", "phone": "9876543210", "vehicle": "Honda City", "reg_no": "MH01 AB1234", "service": "Full Service + AC Repair", "technician": "Ramesh Kumar", "status": "In Progress", "date": "2024-03-15", "estimate": 8500, "priority": "High"},
    {"id": "JC-0047", "customer": "Sunita Patel", "phone": "9823456789", "vehicle": "Hyundai Creta", "reg_no": "MH04 GH3456", "service": "Oil Change + Wheel Alignment", "technician": "Suresh Patil", "status": "Completed", "date": "2024-03-14", "estimate": 3200, "priority": "Normal"},
    {"id": "JC-0046", "customer": "Anil Kumar", "phone": "9712345678", "vehicle": "Toyota Fortuner", "reg_no": "MH03 EF9012", "service": "Brake Pad Replacement", "technician": "Vijay More", "status": "Waiting", "date": "2024-03-14", "estimate": 4500, "priority": "Urgent"},
    {"id": "JC-0045", "customer": "Priya Mehta", "phone": "9845123456", "vehicle": "Maruti Swift", "reg_no": "MH02 CD5678", "service": "Battery Replacement", "technician": "Ramesh Kumar", "status": "Completed", "date": "2024-03-13", "estimate": 6500, "priority": "Normal"},
]
