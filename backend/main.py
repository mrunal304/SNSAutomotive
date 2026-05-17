"""
SNS Automotive CRM — FastAPI Backend
=====================================
Current data source : in-memory mock data (app/services/mock_data.py)
Future  data source : MySQL via SQLAlchemy (app/models/models.py + app/database.py)

To switch to MySQL:
  1. Set DATABASE_URL env var  →  "mysql+mysqlconnector://user:pass@host/dbname"
  2. Run: python -c "from app.database import engine; from app.models.models import Base; Base.metadata.create_all(engine)"
  3. Replace list operations in each router with SQLAlchemy session queries
  4. Frontend stays 100% unchanged — same endpoints, same JSON shape
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import (
    dashboard, customers, invoices, appointments,
    technicians, jobcards, inquiries, analytics,
    expenses, vendors, tickets, warranties,
)

app = FastAPI(
    title="SNS Automotive CRM API",
    description="Scalable FastAPI backend for SNS Automotive Service Center CRM",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ───────────────────────────────────────────────────────────────────
app.include_router(dashboard.router,     prefix="/dashboard",    tags=["Dashboard"])
app.include_router(customers.router,     prefix="/customers",    tags=["Customers"])
app.include_router(invoices.router,      prefix="/invoices",     tags=["Invoices"])
app.include_router(appointments.router,  prefix="/appointments", tags=["Appointments"])
app.include_router(technicians.router,   prefix="/technicians",  tags=["Technicians"])
app.include_router(jobcards.router,      prefix="/jobcards",     tags=["Job Cards"])
app.include_router(inquiries.router,     prefix="/inquiries",    tags=["Inquiries"])
app.include_router(analytics.router,     prefix="/analytics",    tags=["Analytics"])
app.include_router(expenses.router,      prefix="/expenses",     tags=["Expenses"])
app.include_router(vendors.router,       prefix="/vendors",      tags=["Vendors"])
app.include_router(tickets.router,       prefix="/tickets",      tags=["Tickets"])
app.include_router(warranties.router,    prefix="/warranties",   tags=["Warranties"])


@app.get("/", tags=["Health"])
def root():
    return {
        "status": "ok",
        "service": "SNS Automotive CRM API",
        "version": "2.0.0",
        "docs": "/docs",
    }


@app.get("/health", tags=["Health"])
def health():
    return {"status": "healthy"}
