from fastapi import APIRouter, HTTPException
from typing import List, Optional
from pydantic import BaseModel
from datetime import date

router = APIRouter()


class WarrantyBase(BaseModel):
    customer: str
    vehicle: str
    service: str
    technician_name: Optional[str] = None
    service_date: str
    expiry_date: str
    status: str = "Active"
    claim_status: Optional[str] = None


class WarrantyCreate(WarrantyBase):
    pass


class WarrantyOut(WarrantyBase):
    id: str

    class Config:
        from_attributes = True


_warranties = [
    {"id": "WC-001", "customer": "Rahul Sharma", "vehicle": "Honda City · MH01AB1234", "service": "Brake Pad Replacement", "technician_name": "Ramesh Kumar", "service_date": "2023-12-15", "expiry_date": "2024-12-15", "status": "Active", "claim_status": None},
    {"id": "WC-002", "customer": "Anil Kumar", "vehicle": "Toyota Fortuner · MH03EF9012", "service": "Engine Overhaul", "technician_name": "Vijay More", "service_date": "2024-01-10", "expiry_date": "2025-01-10", "status": "Active", "claim_status": "Claim Filed"},
    {"id": "WC-003", "customer": "Sunita Patel", "vehicle": "Hyundai Creta · MH04GH3456", "service": "AC Compressor Replacement", "technician_name": "Suresh Patil", "service_date": "2023-06-20", "expiry_date": "2024-06-20", "status": "Expired", "claim_status": None},
    {"id": "WC-004", "customer": "Deepak Singh", "vehicle": "Ford Endeavour · MH05IJ7890", "service": "Suspension Overhaul", "technician_name": "Ramesh Kumar", "service_date": "2024-02-28", "expiry_date": "2025-02-28", "status": "Active", "claim_status": None},
]
_counter = len(_warranties)


@router.get("/", response_model=List[WarrantyOut])
def get_warranties(status: Optional[str] = None):
    result = _warranties
    if status:
        result = [w for w in result if w["status"].lower() == status.lower()]
    return result


@router.post("/", response_model=WarrantyOut, status_code=201)
def create_warranty(warranty: WarrantyCreate):
    global _counter
    _counter += 1
    new_w = {**warranty.model_dump(), "id": f"WC-{str(_counter).zfill(3)}"}
    _warranties.append(new_w)
    return new_w


@router.put("/{warranty_id}/claim", response_model=WarrantyOut)
def file_claim(warranty_id: str):
    for i, w in enumerate(_warranties):
        if w["id"] == warranty_id:
            _warranties[i] = {**w, "claim_status": "Claim Filed"}
            return _warranties[i]
    raise HTTPException(status_code=404, detail="Warranty not found")
