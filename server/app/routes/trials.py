from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models.trial import Trial
from app.schemas.trial import TrialCreate, TrialResponse

router = APIRouter(prefix="/trials", tags=["trials"])


@router.get("/", response_model=List[TrialResponse])
def get_trials(
    search:        Optional[str] = Query(None, description="Search by NCT ID, title, or drug name"),
    status:        Optional[str] = Query(None),
    phase:         Optional[str] = Query(None),
    sponsor:       Optional[str] = Query(None),
    drug_name:     Optional[str] = Query(None),
    study_type:    Optional[str] = Query(None),
    has_results:   Optional[bool] = Query(None),
    page:          int = Query(1, ge=1),
    page_size:     int = Query(25, le=100),
    db:            Session = Depends(get_db),
):
    query = db.query(Trial)
    if search:
        q = f"%{search}%"
        query = query.filter(
            Trial.nct_id.ilike(q) | Trial.trial_title.ilike(q) | Trial.drug_name.ilike(q)
        )
    if status:
        query = query.filter(Trial.status == status)
    if phase:
        query = query.filter(Trial.phase == phase)
    if sponsor:
        query = query.filter(Trial.sponsor.ilike(f"%{sponsor}%"))
    if drug_name:
        query = query.filter(Trial.drug_name.ilike(f"%{drug_name}%"))
    if study_type:
        query = query.filter(Trial.study_type == study_type)
    if has_results is not None:
        query = query.filter(Trial.has_results == has_results)

    offset = (page - 1) * page_size
    return query.offset(offset).limit(page_size).all()


@router.get("/filters", summary="Get distinct filter values for trials")
def get_trial_filters(db: Session = Depends(get_db)):
    return {
        "statuses":     [r[0] for r in db.query(Trial.status).distinct() if r[0]],
        "phases":       [r[0] for r in db.query(Trial.phase).distinct() if r[0]],
        "study_types":  [r[0] for r in db.query(Trial.study_type).distinct() if r[0]],
        "sponsors":     [r[0] for r in db.query(Trial.sponsor).distinct() if r[0]],
    }


@router.get("/{nct_id}", response_model=TrialResponse)
def get_trial(nct_id: str, db: Session = Depends(get_db)):
    trial = db.query(Trial).filter(Trial.nct_id == nct_id).first()
    if not trial:
        raise HTTPException(status_code=404, detail="Trial not found")
    return trial


@router.post("/", response_model=TrialResponse, status_code=201)
def create_trial(payload: TrialCreate, db: Session = Depends(get_db)):
    trial = Trial(**payload.model_dump())
    db.add(trial)
    db.commit()
    db.refresh(trial)
    return trial


@router.put("/{nct_id}", response_model=TrialResponse)
def update_trial(nct_id: str, payload: TrialCreate, db: Session = Depends(get_db)):
    trial = db.query(Trial).filter(Trial.nct_id == nct_id).first()
    if not trial:
        raise HTTPException(status_code=404, detail="Trial not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(trial, field, value)
    db.commit()
    db.refresh(trial)
    return trial


@router.delete("/{nct_id}", status_code=204)
def delete_trial(nct_id: str, db: Session = Depends(get_db)):
    trial = db.query(Trial).filter(Trial.nct_id == nct_id).first()
    if not trial:
        raise HTTPException(status_code=404, detail="Trial not found")
    db.delete(trial)
    db.commit()