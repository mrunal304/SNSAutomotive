from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import dashboard, customers, invoices, appointments, technicians, jobcards

app = FastAPI(
    title="SNS Automotive CRM API",
    description="Backend API for SNS Automotive Service Center CRM",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])
app.include_router(customers.router, prefix="/customers", tags=["Customers"])
app.include_router(invoices.router, prefix="/invoices", tags=["Invoices"])
app.include_router(appointments.router, prefix="/appointments", tags=["Appointments"])
app.include_router(technicians.router, prefix="/technicians", tags=["Technicians"])
app.include_router(jobcards.router, prefix="/jobcards", tags=["Job Cards"])


@app.get("/", tags=["Health"])
def root():
    return {"status": "ok", "message": "SNS Automotive CRM API is running"}


@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "healthy", "service": "SNS Automotive CRM"}
