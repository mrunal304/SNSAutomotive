from fastapi import APIRouter, HTTPException
from typing import List, Optional
from app.schemas.schemas import Invoice, InvoiceCreate
from app.services.mock_data import INVOICES
from datetime import date
import copy

router = APIRouter()
_invoices = copy.deepcopy(INVOICES)
_counter = 46


@router.get("/", response_model=List[Invoice])
def get_invoices(status: Optional[str] = None, customer_id: Optional[int] = None):
    result = _invoices
    if status:
        result = [i for i in result if i["status"].lower() == status.lower()]
    return result


@router.get("/{invoice_id}", response_model=Invoice)
def get_invoice(invoice_id: str):
    for inv in _invoices:
        if inv["id"] == invoice_id:
            return inv
    raise HTTPException(status_code=404, detail="Invoice not found")


@router.post("/", response_model=Invoice, status_code=201)
def create_invoice(invoice: InvoiceCreate):
    global _counter
    _counter += 1
    pending = invoice.amount - invoice.paid
    status = "Paid" if pending == 0 else ("Partial" if invoice.paid > 0 else "Pending")
    new_inv = {
        **invoice.model_dump(),
        "id": f"INV-{str(_counter).zfill(4)}",
        "pending": pending,
        "date": str(date.today()),
        "status": status,
    }
    _invoices.append(new_inv)
    return new_inv


@router.put("/{invoice_id}", response_model=Invoice)
def update_invoice(invoice_id: str, invoice: InvoiceCreate):
    for i, inv in enumerate(_invoices):
        if inv["id"] == invoice_id:
            pending = invoice.amount - invoice.paid
            status = "Paid" if pending == 0 else ("Partial" if invoice.paid > 0 else "Pending")
            _invoices[i] = {**inv, **invoice.model_dump(), "pending": pending, "status": status}
            return _invoices[i]
    raise HTTPException(status_code=404, detail="Invoice not found")
