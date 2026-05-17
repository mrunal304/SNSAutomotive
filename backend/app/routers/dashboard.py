from fastapi import APIRouter
from app.schemas.schemas import DashboardStats
from app.services.mock_data import CUSTOMERS, INVOICES, JOB_CARDS

router = APIRouter()


@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats():
    active_jobs = len([j for j in JOB_CARDS if j["status"] == "In Progress"])
    completed_services = len([j for j in JOB_CARDS if j["status"] == "Completed"])
    pending_invoices = len([i for i in INVOICES if i["status"] == "Pending"])
    balance_amount = sum(i["pending"] for i in INVOICES)

    return DashboardStats(
        inquiries_today=12,
        balance_amount=balance_amount,
        active_jobs=active_jobs,
        completed_services=completed_services,
        total_customers=len(CUSTOMERS),
        pending_invoices=pending_invoices,
    )
