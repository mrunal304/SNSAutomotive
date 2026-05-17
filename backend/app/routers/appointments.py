from fastapi import APIRouter, HTTPException
from typing import List, Optional
from app.schemas.schemas import Appointment, AppointmentCreate
from app.services.mock_data import APPOINTMENTS
import copy

router = APIRouter()
_appointments = copy.deepcopy(APPOINTMENTS)
_next_id = len(_appointments) + 1


@router.get("/", response_model=List[Appointment])
def get_appointments(date: Optional[str] = None, status: Optional[str] = None):
    result = _appointments
    if date:
        result = [a for a in result if a["date"] == date]
    if status:
        result = [a for a in result if a["status"].lower() == status.lower()]
    return result


@router.get("/{appointment_id}", response_model=Appointment)
def get_appointment(appointment_id: int):
    for a in _appointments:
        if a["id"] == appointment_id:
            return a
    raise HTTPException(status_code=404, detail="Appointment not found")


@router.post("/", response_model=Appointment, status_code=201)
def create_appointment(appointment: AppointmentCreate):
    global _next_id
    new_appt = {**appointment.model_dump(), "id": _next_id, "status": "Pending"}
    _appointments.append(new_appt)
    _next_id += 1
    return new_appt


@router.put("/{appointment_id}", response_model=Appointment)
def update_appointment(appointment_id: int, appointment: AppointmentCreate):
    for i, a in enumerate(_appointments):
        if a["id"] == appointment_id:
            _appointments[i] = {**a, **appointment.model_dump()}
            return _appointments[i]
    raise HTTPException(status_code=404, detail="Appointment not found")


@router.delete("/{appointment_id}")
def delete_appointment(appointment_id: int):
    for i, a in enumerate(_appointments):
        if a["id"] == appointment_id:
            _appointments.pop(i)
            return {"message": "Appointment deleted"}
    raise HTTPException(status_code=404, detail="Appointment not found")
