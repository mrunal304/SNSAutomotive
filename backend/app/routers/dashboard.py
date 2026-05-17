from fastapi import APIRouter
from app.services.mock_data import CUSTOMERS, INVOICES, JOB_CARDS, APPOINTMENTS

router = APIRouter()


@router.get("/stats")
def get_dashboard_stats():
    active_jobs = len([j for j in JOB_CARDS if j["status"] == "In Progress"])
    completed_services = len([j for j in JOB_CARDS if j["status"] == "Completed"])
    pending_invoices = len([i for i in INVOICES if i["status"] == "Pending"])
    balance_amount = sum(i["pending"] for i in INVOICES)

    return {
        "inquiries_today": 12,
        "balance_amount": balance_amount,
        "active_jobs": active_jobs,
        "completed_services": completed_services,
        "total_customers": len(CUSTOMERS),
        "pending_invoices": pending_invoices,
    }


@router.get("/balance-accounts")
def get_balance_accounts():
    """Customers with pending invoice amounts — used by dashboard balance section."""
    accounts = []
    for inv in INVOICES:
        if inv["pending"] > 0:
            existing = next((a for a in accounts if a["name"] == inv["customer"]), None)
            if existing:
                existing["pendingAmount"] += inv["pending"]
                existing["invoiceCount"] += 1
            else:
                customer = next((c for c in CUSTOMERS if c["name"] == inv["customer"]), {})
                accounts.append({
                    "id": len(accounts) + 1,
                    "name": inv["customer"],
                    "phone": inv.get("phone", customer.get("phone", "")),
                    "vehicle": customer.get("vehicle", ""),
                    "invoiceCount": 1,
                    "pendingAmount": inv["pending"],
                })
    return accounts


@router.get("/recent-jobs")
def get_recent_jobs():
    """Last 5 job cards for the dashboard feed."""
    recent = sorted(JOB_CARDS, key=lambda j: j["date"], reverse=True)[:5]
    return [
        {
            "id": j["id"],
            "customer": j["customer"],
            "vehicle": j["reg_no"],
            "service": j["service"],
            "status": j["status"],
            "tech": j["technician"],
        }
        for j in recent
    ]


@router.get("/today-appointments")
def get_today_appointments():
    """Appointments for the current day."""
    return [
        {
            "id": a["id"],
            "time": a["time"],
            "customer": a["customer"],
            "service": a["service"],
            "vehicle": a["reg_no"],
        }
        for a in APPOINTMENTS
    ]
