"""
SQLAlchemy ORM models — MySQL-ready.

These models mirror the Pydantic schemas exactly so swapping
mock_data → DB queries requires only updating the service layer.
"""

from sqlalchemy import Column, Integer, String, Float, Text, Date, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.database import Base
import enum


class StatusEnum(str, enum.Enum):
    active = "Active"
    inactive = "Inactive"


class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    phone = Column(String(15), nullable=False, index=True)
    email = Column(String(150), nullable=True)
    vehicle = Column(String(100), nullable=False)
    reg_no = Column(String(20), nullable=False, index=True)
    total_jobs = Column(Integer, default=0)
    last_visit = Column(String(20), nullable=True)
    status = Column(String(20), default="Active")
    total_spend = Column(Float, default=0.0)

    invoices = relationship("Invoice", back_populates="customer_ref", lazy="dynamic")
    job_cards = relationship("JobCard", back_populates="customer_ref", lazy="dynamic")


class Invoice(Base):
    __tablename__ = "invoices"

    id = Column(String(20), primary_key=True, index=True)
    job_id = Column(String(20), ForeignKey("job_cards.id"), nullable=True)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=True)
    customer = Column(String(150), nullable=False)
    phone = Column(String(15), nullable=True)
    services = Column(Text, nullable=False)
    amount = Column(Float, nullable=False)
    paid = Column(Float, default=0.0)
    pending = Column(Float, default=0.0)
    date = Column(String(20), nullable=False)
    status = Column(String(20), default="Pending")   # Paid | Pending | Partial

    customer_ref = relationship("Customer", back_populates="invoices")


class JobCard(Base):
    __tablename__ = "job_cards"

    id = Column(String(20), primary_key=True, index=True)
    customer = Column(String(150), nullable=False)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=True)
    phone = Column(String(15), nullable=True)
    vehicle = Column(String(100), nullable=False)
    reg_no = Column(String(20), nullable=False)
    service = Column(Text, nullable=False)
    technician = Column(String(150), nullable=True)
    technician_id = Column(Integer, ForeignKey("technicians.id"), nullable=True)
    status = Column(String(20), default="Waiting")   # Waiting | In Progress | Completed | Cancelled
    date = Column(String(20), nullable=False)
    estimate = Column(Float, default=0.0)
    priority = Column(String(20), default="Normal")  # Normal | High | Urgent

    customer_ref = relationship("Customer", back_populates="job_cards")
    technician_ref = relationship("Technician", back_populates="job_cards")


class Technician(Base):
    __tablename__ = "technicians"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    phone = Column(String(15), nullable=False)
    specialization = Column(String(100), nullable=False)
    experience = Column(String(50), nullable=True)
    active_jobs = Column(Integer, default=0)
    completed_jobs = Column(Integer, default=0)
    rating = Column(Float, default=0.0)
    status = Column(String(20), default="Available")  # Available | Busy | Off Duty

    job_cards = relationship("JobCard", back_populates="technician_ref", lazy="dynamic")


class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    customer = Column(String(150), nullable=False)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=True)
    phone = Column(String(15), nullable=True)
    vehicle = Column(String(100), nullable=False)
    reg_no = Column(String(20), nullable=True)
    service = Column(String(200), nullable=False)
    date = Column(String(20), nullable=False)
    time = Column(String(20), nullable=False)
    technician = Column(String(150), nullable=True)
    technician_id = Column(Integer, ForeignKey("technicians.id"), nullable=True)
    status = Column(String(20), default="Pending")   # Pending | Confirmed | Cancelled


class Inquiry(Base):
    __tablename__ = "inquiries"

    id = Column(String(30), primary_key=True, index=True)
    customer_name = Column(String(150), nullable=False)
    phone = Column(String(15), nullable=False)
    email = Column(String(150), nullable=True)
    notes = Column(Text, nullable=True)
    priority = Column(String(20), default="Medium")  # High | Medium | Low
    status = Column(String(30), default="Inquired")  # Inquired | Contacted | Converted | Closed
    service = Column(String(100), nullable=True)
    date = Column(String(20), nullable=False)


class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    description = Column(Text, nullable=False)
    category = Column(String(50), nullable=False)
    amount = Column(Float, nullable=False)
    date = Column(String(20), nullable=False)
    paid_by = Column(String(50), nullable=True)
    vendor = Column(String(150), nullable=True)
    status = Column(String(20), default="Paid")     # Paid | Pending


class Vendor(Base):
    __tablename__ = "vendors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    contact = Column(String(150), nullable=True)
    phone = Column(String(15), nullable=True)
    email = Column(String(150), nullable=True)
    category = Column(String(100), nullable=True)
    payment_terms = Column(String(50), nullable=True)
    outstanding_amount = Column(Float, default=0.0)
    rating = Column(Float, default=0.0)
    status = Column(String(20), default="Active")


class Ticket(Base):
    __tablename__ = "tickets"

    id = Column(String(20), primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    customer = Column(String(150), nullable=False)
    priority = Column(String(20), default="Normal")  # Urgent | High | Normal | Low
    status = Column(String(20), default="Open")      # Open | In Progress | Resolved
    date = Column(String(20), nullable=False)
    assigned_to = Column(String(150), nullable=True)
    description = Column(Text, nullable=True)


class Warranty(Base):
    __tablename__ = "warranties"

    id = Column(String(20), primary_key=True, index=True)
    customer = Column(String(150), nullable=False)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=True)
    vehicle = Column(String(150), nullable=False)
    service = Column(String(200), nullable=False)
    technician_name = Column(String(150), nullable=True)
    service_date = Column(String(20), nullable=False)
    expiry_date = Column(String(20), nullable=False)
    status = Column(String(20), default="Active")   # Active | Expired
    claim_status = Column(String(50), nullable=True)
