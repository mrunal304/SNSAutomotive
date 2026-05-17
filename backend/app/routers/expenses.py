from fastapi import APIRouter, HTTPException
from typing import List, Optional
from pydantic import BaseModel
from datetime import date
import copy

router = APIRouter()


class ExpenseBase(BaseModel):
    description: str
    category: str
    amount: float
    paid_by: Optional[str] = None
    vendor: Optional[str] = None
    status: str = "Paid"


class ExpenseCreate(ExpenseBase):
    pass


class ExpenseOut(ExpenseBase):
    id: int
    date: str

    class Config:
        from_attributes = True


_expenses = [
    {"id": 1, "description": "Spare parts purchase - Shree Auto Parts", "category": "Parts & Materials", "amount": 45000, "date": "2024-03-15", "paid_by": "UPI", "vendor": "Shree Auto Parts", "status": "Paid"},
    {"id": 2, "description": "Electricity bill - March 2024", "category": "Utilities", "amount": 8500, "date": "2024-03-14", "paid_by": "Net Banking", "vendor": "MSEB", "status": "Paid"},
    {"id": 3, "description": "Tyre stock purchase", "category": "Parts & Materials", "amount": 28000, "date": "2024-03-12", "paid_by": "Cheque", "vendor": "Mumbai Tyres Hub", "status": "Pending"},
    {"id": 4, "description": "Staff salaries - March 2024", "category": "Salaries", "amount": 95000, "date": "2024-03-10", "paid_by": "NEFT", "vendor": "-", "status": "Paid"},
    {"id": 5, "description": "Workshop equipment maintenance", "category": "Maintenance", "amount": 12000, "date": "2024-03-08", "paid_by": "Cash", "vendor": "Toolmaster Pvt Ltd", "status": "Paid"},
    {"id": 6, "description": "Lubricants & oils stock", "category": "Parts & Materials", "amount": 15000, "date": "2024-03-05", "paid_by": "UPI", "vendor": "Ganesh Lubricants", "status": "Paid"},
]
_next_id = len(_expenses) + 1


@router.get("/", response_model=List[ExpenseOut])
def get_expenses(category: Optional[str] = None, status: Optional[str] = None):
    result = _expenses
    if category:
        result = [e for e in result if e["category"].lower() == category.lower()]
    if status:
        result = [e for e in result if e["status"].lower() == status.lower()]
    return result


@router.post("/", response_model=ExpenseOut, status_code=201)
def create_expense(expense: ExpenseCreate):
    global _next_id
    new_exp = {**expense.model_dump(), "id": _next_id, "date": str(date.today())}
    _expenses.append(new_exp)
    _next_id += 1
    return new_exp


@router.get("/{expense_id}", response_model=ExpenseOut)
def get_expense(expense_id: int):
    for e in _expenses:
        if e["id"] == expense_id:
            return e
    raise HTTPException(status_code=404, detail="Expense not found")
