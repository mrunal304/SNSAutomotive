from fastapi import APIRouter, HTTPException
from typing import List, Optional
from pydantic import BaseModel
from datetime import date

router = APIRouter()


class TicketBase(BaseModel):
    title: str
    customer: str
    priority: str = "Normal"
    status: str = "Open"
    assigned_to: Optional[str] = None
    description: Optional[str] = None


class TicketCreate(TicketBase):
    pass


class TicketUpdate(BaseModel):
    status: Optional[str] = None
    assigned_to: Optional[str] = None


class TicketOut(TicketBase):
    id: str
    date: str

    class Config:
        from_attributes = True


_tickets = [
    {"id": "TKT-001", "title": "Customer complaint - delayed service", "customer": "Rahul Sharma", "priority": "High", "status": "Open", "date": "2024-03-15", "assigned_to": "Admin", "description": "Customer says his Honda City service is taking longer than promised"},
    {"id": "TKT-002", "title": "Warranty claim on brake pads", "customer": "Anil Kumar", "priority": "Normal", "status": "In Progress", "date": "2024-03-14", "assigned_to": "Ramesh Kumar", "description": "Brake pads replaced 3 months ago, claim they are worn out prematurely"},
    {"id": "TKT-003", "title": "Invoice discrepancy - overcharged", "customer": "Priya Mehta", "priority": "High", "status": "Resolved", "date": "2024-03-13", "assigned_to": "Admin", "description": "Customer says she was charged for service not performed"},
    {"id": "TKT-004", "title": "AC still not working post repair", "customer": "Deepak Singh", "priority": "Urgent", "status": "Open", "date": "2024-03-12", "assigned_to": "Suresh Patil", "description": "AC was repaired 1 week ago, same issue has returned"},
]
_counter = len(_tickets)


@router.get("/", response_model=List[TicketOut])
def get_tickets(status: Optional[str] = None, priority: Optional[str] = None):
    result = _tickets
    if status:
        result = [t for t in result if t["status"].lower() == status.lower()]
    if priority:
        result = [t for t in result if t["priority"].lower() == priority.lower()]
    return result


@router.post("/", response_model=TicketOut, status_code=201)
def create_ticket(ticket: TicketCreate):
    global _counter
    _counter += 1
    new_t = {**ticket.model_dump(), "id": f"TKT-{str(_counter).zfill(3)}", "date": str(date.today())}
    _tickets.append(new_t)
    return new_t


@router.put("/{ticket_id}", response_model=TicketOut)
def update_ticket(ticket_id: str, data: TicketUpdate):
    for i, t in enumerate(_tickets):
        if t["id"] == ticket_id:
            _tickets[i] = {**t, **{k: v for k, v in data.model_dump().items() if v is not None}}
            return _tickets[i]
    raise HTTPException(status_code=404, detail="Ticket not found")
