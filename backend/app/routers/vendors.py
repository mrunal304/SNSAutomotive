from fastapi import APIRouter, HTTPException
from typing import List, Optional
from pydantic import BaseModel

router = APIRouter()


class VendorBase(BaseModel):
    name: str
    contact: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    category: Optional[str] = None
    payment_terms: Optional[str] = None
    outstanding_amount: float = 0.0
    rating: float = 0.0
    status: str = "Active"


class VendorCreate(VendorBase):
    pass


class VendorOut(VendorBase):
    id: int

    class Config:
        from_attributes = True


_vendors = [
    {"id": 1, "name": "Shree Auto Parts", "contact": "Ramesh Gupta", "phone": "9876511111", "email": "shree@autoparts.com", "category": "Spare Parts", "payment_terms": "Net 30", "outstanding_amount": 45000, "rating": 4.5, "status": "Active"},
    {"id": 2, "name": "Mumbai Tyres Hub", "contact": "Suresh Shah", "phone": "9845622222", "email": "info@mumbaitures.com", "category": "Tyres & Wheels", "payment_terms": "Immediate", "outstanding_amount": 18000, "rating": 4.8, "status": "Active"},
    {"id": 3, "name": "Ganesh Lubricants", "contact": "Ganesh Patil", "phone": "9712733333", "email": "ganesh@lubes.com", "category": "Lubricants & Fluids", "payment_terms": "Net 15", "outstanding_amount": 9200, "rating": 4.2, "status": "Active"},
    {"id": 4, "name": "Omega Auto Electronics", "contact": "Vijay Mehta", "phone": "9823844444", "email": "omega@electronics.com", "category": "Electrical Parts", "payment_terms": "Net 30", "outstanding_amount": 0, "rating": 4.6, "status": "Inactive"},
]
_next_id = len(_vendors) + 1


@router.get("/", response_model=List[VendorOut])
def get_vendors(status: Optional[str] = None):
    result = _vendors
    if status:
        result = [v for v in result if v["status"].lower() == status.lower()]
    return result


@router.post("/", response_model=VendorOut, status_code=201)
def create_vendor(vendor: VendorCreate):
    global _next_id
    new_v = {**vendor.model_dump(), "id": _next_id}
    _vendors.append(new_v)
    _next_id += 1
    return new_v


@router.put("/{vendor_id}", response_model=VendorOut)
def update_vendor(vendor_id: int, vendor: VendorCreate):
    for i, v in enumerate(_vendors):
        if v["id"] == vendor_id:
            _vendors[i] = {**v, **vendor.model_dump()}
            return _vendors[i]
    raise HTTPException(status_code=404, detail="Vendor not found")
