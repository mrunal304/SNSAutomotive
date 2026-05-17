from pydantic import BaseModel
from typing import Optional


class CustomerBase(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    vehicle: str
    reg_no: str
    status: str = "Active"


class CustomerCreate(CustomerBase):
    pass


class Customer(CustomerBase):
    id: int
    total_jobs: int = 0
    last_visit: Optional[str] = None
    total_spend: float = 0.0

    class Config:
        from_attributes = True


class InvoiceBase(BaseModel):
    customer: str
    services: str
    amount: float
    paid: float = 0.0


class InvoiceCreate(InvoiceBase):
    job_id: str


class Invoice(InvoiceBase):
    id: str
    job_id: str
    pending: float
    date: str
    status: str

    class Config:
        from_attributes = True


class AppointmentBase(BaseModel):
    customer: str
    phone: str
    vehicle: str
    reg_no: str
    service: str
    date: str
    time: str
    technician: str


class AppointmentCreate(AppointmentBase):
    pass


class Appointment(AppointmentBase):
    id: int
    status: str = "Pending"

    class Config:
        from_attributes = True


class TechnicianBase(BaseModel):
    name: str
    phone: str
    specialization: str
    experience: str


class TechnicianCreate(TechnicianBase):
    pass


class Technician(TechnicianBase):
    id: int
    active_jobs: int = 0
    completed_jobs: int = 0
    rating: float = 0.0
    status: str = "Available"

    class Config:
        from_attributes = True


class JobCardBase(BaseModel):
    customer: str
    phone: str
    vehicle: str
    reg_no: str
    service: str
    technician: str
    estimate: float
    priority: str = "Normal"


class JobCardCreate(JobCardBase):
    pass


class JobCard(JobCardBase):
    id: str
    status: str = "Waiting"
    date: str

    class Config:
        from_attributes = True


class DashboardStats(BaseModel):
    inquiries_today: int
    balance_amount: float
    active_jobs: int
    completed_services: int
    total_customers: int
    pending_invoices: int
