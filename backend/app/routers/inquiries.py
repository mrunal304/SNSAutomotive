from fastapi import APIRouter, HTTPException
from typing import List, Optional
from pydantic import BaseModel
from datetime import date
import copy, random

router = APIRouter()


# ── Pydantic schemas ──────────────────────────────────────────────────────────

class InquiryBase(BaseModel):
    customer_name: str
    phone: str
    email: Optional[str] = "N/A"
    notes: Optional[str] = None
    priority: str = "Medium"
    status: str = "Inquired"
    service: Optional[str] = None
    date: Optional[str] = None


class InquiryCreate(InquiryBase):
    pass


class InquiryUpdate(BaseModel):
    status: Optional[str] = None
    priority: Optional[str] = None
    notes: Optional[str] = None


class InquiryOut(InquiryBase):
    id: str

    class Config:
        from_attributes = True


# ── In-memory store (swap for DB queries when MySQL is ready) ─────────────────

_inquiries: List[dict] = [
    {"id": "INQ-730488209", "customer_name": "Swarup Katargunde", "phone": "9819605020", "email": "N/A", "notes": '"Morel Dapping sheet for bonet"', "priority": "High", "status": "Inquired", "service": "Denting & Painting", "date": "2026-05-17"},
    {"id": "INQ-866839945", "customer_name": "Hemant Patole", "phone": "9930246555", "email": "N/A", "notes": '"Innova tail light isse"', "priority": "Medium", "status": "Inquired", "service": "Electrical", "date": "2026-05-12"},
    {"id": "INQ-123456001", "customer_name": "Rajesh Verma", "phone": "9876500001", "email": "rajesh@email.com", "notes": '"Interested in full service package for Honda Amaze 2020"', "priority": "Low", "status": "Inquired", "service": "Full Service", "date": "2026-05-10"},
    {"id": "INQ-123456002", "customer_name": "Kavitha Nair", "phone": "9845600002", "email": "kavitha@email.com", "notes": '"AC not cooling properly, need diagnosis and repair quote"', "priority": "High", "status": "Contacted", "service": "AC Repair", "date": "2026-05-08"},
]


def _new_id() -> str:
    return f"INQ-{random.randint(100000000, 999999999)}"


# ── Routes ────────────────────────────────────────────────────────────────────

@router.get("/", response_model=List[InquiryOut])
def get_inquiries(
    status: Optional[str] = None,
    priority: Optional[str] = None,
    service: Optional[str] = None,
):
    result = _inquiries
    if status:
        result = [i for i in result if i["status"].lower() == status.lower()]
    if priority:
        result = [i for i in result if i["priority"].lower() == priority.lower()]
    if service:
        result = [i for i in result if (i.get("service") or "").lower() == service.lower()]
    return result


@router.get("/{inquiry_id}", response_model=InquiryOut)
def get_inquiry(inquiry_id: str):
    for inq in _inquiries:
        if inq["id"] == inquiry_id:
            return inq
    raise HTTPException(status_code=404, detail="Inquiry not found")


@router.post("/", response_model=InquiryOut, status_code=201)
def create_inquiry(inquiry: InquiryCreate):
    new_inq = {
        **inquiry.model_dump(),
        "id": _new_id(),
        "date": inquiry.date or str(date.today()),
    }
    _inquiries.insert(0, new_inq)
    return new_inq


@router.put("/{inquiry_id}", response_model=InquiryOut)
def update_inquiry(inquiry_id: str, data: InquiryUpdate):
    for i, inq in enumerate(_inquiries):
        if inq["id"] == inquiry_id:
            _inquiries[i] = {**inq, **{k: v for k, v in data.model_dump().items() if v is not None}}
            return _inquiries[i]
    raise HTTPException(status_code=404, detail="Inquiry not found")


@router.delete("/{inquiry_id}")
def delete_inquiry(inquiry_id: str):
    for i, inq in enumerate(_inquiries):
        if inq["id"] == inquiry_id:
            _inquiries.pop(i)
            return {"message": "Inquiry deleted successfully"}
    raise HTTPException(status_code=404, detail="Inquiry not found")
