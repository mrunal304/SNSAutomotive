from fastapi import APIRouter
from app.services.mock_data import JOB_CARDS, CUSTOMERS

router = APIRouter()


@router.get("/")
def get_analytics():
    """
    Returns analytics data. Currently derived from mock data.
    When MySQL is connected, replace with aggregated DB queries.
    """
    return {
        "monthly_revenue": [120000, 145000, 98000, 167000, 152000, 185000],
        "months": ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
        "service_breakdown": [
            {"service": "Full Service", "count": 45, "revenue": 189000},
            {"service": "Repair & Diagnostics", "count": 32, "revenue": 134400},
            {"service": "Denting & Painting", "count": 18, "revenue": 162000},
            {"service": "Oil & Filter Change", "count": 67, "revenue": 87100},
            {"service": "Tyre Services", "count": 29, "revenue": 52200},
            {"service": "AC Service", "count": 24, "revenue": 72000},
        ],
        "top_technicians": [
            {"name": "Ajay Yadav", "jobs": 52, "revenue": 312000, "rating": 4.9},
            {"name": "Ramesh Kumar", "jobs": 48, "revenue": 249600, "rating": 4.8},
            {"name": "Kishore Nair", "jobs": 41, "revenue": 213200, "rating": 4.7},
            {"name": "Suresh Patil", "jobs": 38, "revenue": 172900, "rating": 4.6},
        ],
        "summary": {
            "revenue": 185000,
            "total_jobs": 215,
            "new_customers": 34,
            "avg_job_value": 4200,
            "revenue_change": 18,
            "jobs_change": 12,
            "customers_change": 8,
            "avg_change": -3,
        },
    }
