from fastapi import APIRouter, HTTPException
from typing import List, Optional
from app.schemas.schemas import JobCard, JobCardCreate
from app.services.mock_data import JOB_CARDS
from datetime import date
import copy

router = APIRouter()
_jobcards = copy.deepcopy(JOB_CARDS)
_counter = 48


@router.get("/", response_model=List[JobCard])
def get_jobcards(status: Optional[str] = None, technician: Optional[str] = None):
    result = _jobcards
    if status:
        result = [j for j in result if j["status"].lower() == status.lower()]
    if technician:
        result = [j for j in result if technician.lower() in j["technician"].lower()]
    return result


@router.get("/{jobcard_id}", response_model=JobCard)
def get_jobcard(jobcard_id: str):
    for j in _jobcards:
        if j["id"] == jobcard_id:
            return j
    raise HTTPException(status_code=404, detail="Job card not found")


@router.post("/", response_model=JobCard, status_code=201)
def create_jobcard(jobcard: JobCardCreate):
    global _counter
    _counter += 1
    new_jc = {
        **jobcard.model_dump(),
        "id": f"JC-{str(_counter).zfill(4)}",
        "status": "Waiting",
        "date": str(date.today()),
    }
    _jobcards.append(new_jc)
    return new_jc


@router.put("/{jobcard_id}", response_model=JobCard)
def update_jobcard(jobcard_id: str, jobcard: JobCardCreate):
    for i, j in enumerate(_jobcards):
        if j["id"] == jobcard_id:
            _jobcards[i] = {**j, **jobcard.model_dump()}
            return _jobcards[i]
    raise HTTPException(status_code=404, detail="Job card not found")
