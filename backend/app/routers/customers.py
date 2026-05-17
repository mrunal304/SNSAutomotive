from fastapi import APIRouter, HTTPException
from typing import List, Optional
from app.schemas.schemas import Customer, CustomerCreate
from app.services.mock_data import CUSTOMERS
import copy

router = APIRouter()
_customers = copy.deepcopy(CUSTOMERS)
_next_id = len(_customers) + 1


@router.get("/", response_model=List[Customer])
def get_customers(status: Optional[str] = None, search: Optional[str] = None):
    result = _customers
    if status:
        result = [c for c in result if c["status"].lower() == status.lower()]
    if search:
        q = search.lower()
        result = [c for c in result if q in c["name"].lower() or q in c["phone"] or q in c["vehicle"].lower()]
    return result


@router.get("/{customer_id}", response_model=Customer)
def get_customer(customer_id: int):
    for c in _customers:
        if c["id"] == customer_id:
            return c
    raise HTTPException(status_code=404, detail="Customer not found")


@router.post("/", response_model=Customer, status_code=201)
def create_customer(customer: CustomerCreate):
    global _next_id
    new_customer = {**customer.model_dump(), "id": _next_id, "total_jobs": 0, "last_visit": None, "total_spend": 0.0}
    _customers.append(new_customer)
    _next_id += 1
    return new_customer


@router.put("/{customer_id}", response_model=Customer)
def update_customer(customer_id: int, customer: CustomerCreate):
    for i, c in enumerate(_customers):
        if c["id"] == customer_id:
            _customers[i] = {**c, **customer.model_dump()}
            return _customers[i]
    raise HTTPException(status_code=404, detail="Customer not found")


@router.delete("/{customer_id}")
def delete_customer(customer_id: int):
    for i, c in enumerate(_customers):
        if c["id"] == customer_id:
            _customers.pop(i)
            return {"message": "Customer deleted successfully"}
    raise HTTPException(status_code=404, detail="Customer not found")
