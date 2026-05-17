from fastapi import APIRouter, HTTPException
from typing import List, Optional
from app.schemas.schemas import Technician, TechnicianCreate
from app.services.mock_data import TECHNICIANS
import copy

router = APIRouter()
_technicians = copy.deepcopy(TECHNICIANS)
_next_id = len(_technicians) + 1


@router.get("/", response_model=List[Technician])
def get_technicians(status: Optional[str] = None):
    result = _technicians
    if status:
        result = [t for t in result if t["status"].lower() == status.lower()]
    return result


@router.get("/{technician_id}", response_model=Technician)
def get_technician(technician_id: int):
    for t in _technicians:
        if t["id"] == technician_id:
            return t
    raise HTTPException(status_code=404, detail="Technician not found")


@router.post("/", response_model=Technician, status_code=201)
def create_technician(technician: TechnicianCreate):
    global _next_id
    new_tech = {**technician.model_dump(), "id": _next_id, "active_jobs": 0, "completed_jobs": 0, "rating": 0.0, "status": "Available"}
    _technicians.append(new_tech)
    _next_id += 1
    return new_tech


@router.put("/{technician_id}", response_model=Technician)
def update_technician(technician_id: int, technician: TechnicianCreate):
    for i, t in enumerate(_technicians):
        if t["id"] == technician_id:
            _technicians[i] = {**t, **technician.model_dump()}
            return _technicians[i]
    raise HTTPException(status_code=404, detail="Technician not found")
