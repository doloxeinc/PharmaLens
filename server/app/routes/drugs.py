from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models.drug import Drug
from app.schemas.drug import DrugCreate, DrugResponse

router = APIRouter(prefix="/drugs", tags=["drugs"])


@router.get("/", response_model=List[DrugResponse])
def get_drugs(
    search:        Optional[str] = Query(None, description="Search by drug name or brand name"),
    stage:         Optional[str] = Query(None),
    therapy_area:  Optional[str] = Query(None),
    company:       Optional[str] = Query(None),
    innovation:    Optional[str] = Query(None),
    first_in_class: Optional[bool] = Query(None),
    page:          int = Query(1, ge=1),
    page_size:     int = Query(25, le=100),
    db:            Session = Depends(get_db),
):
    query = db.query(Drug)
    if search:
        q = f"%{search}%"
        query = query.filter(
            Drug.drug_name.ilike(q) | Drug.brand_name.ilike(q) | Drug.generic_name.ilike(q)
        )
    if stage:
        query = query.filter(Drug.stage == stage)
    if therapy_area:
        query = query.filter(Drug.therapy_area == therapy_area)
    if company:
        query = query.filter(Drug.company.ilike(f"%{company}%"))
    if innovation:
        query = query.filter(Drug.innovation == innovation)
    if first_in_class is not None:
        query = query.filter(Drug.first_in_class == first_in_class)

    offset = (page - 1) * page_size
    return query.offset(offset).limit(page_size).all()


@router.get("/filters", summary="Get distinct filter values")
def get_drug_filters(db: Session = Depends(get_db)):
    """Return unique values for each filterable field so the UI can build dropdowns."""
    return {
        "stages":        [r[0] for r in db.query(Drug.stage).distinct() if r[0]],
        "therapy_areas": [r[0] for r in db.query(Drug.therapy_area).distinct() if r[0]],
        "innovations":   [r[0] for r in db.query(Drug.innovation).distinct() if r[0]],
        "companies":     [r[0] for r in db.query(Drug.company).distinct() if r[0]],
    }


@router.get("/{drug_id}", response_model=DrugResponse)
def get_drug(drug_id: int, db: Session = Depends(get_db)):
    drug = db.query(Drug).filter(Drug.id == drug_id).first()
    if not drug:
        raise HTTPException(status_code=404, detail="Drug not found")
    return drug


@router.post("/", response_model=DrugResponse, status_code=201)
def create_drug(payload: DrugCreate, db: Session = Depends(get_db)):
    drug = Drug(**payload.model_dump())
    db.add(drug)
    db.commit()
    db.refresh(drug)
    return drug


@router.put("/{drug_id}", response_model=DrugResponse)
def update_drug(drug_id: int, payload: DrugCreate, db: Session = Depends(get_db)):
    drug = db.query(Drug).filter(Drug.id == drug_id).first()
    if not drug:
        raise HTTPException(status_code=404, detail="Drug not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(drug, field, value)
    db.commit()
    db.refresh(drug)
    return drug


@router.delete("/{drug_id}", status_code=204)
def delete_drug(drug_id: int, db: Session = Depends(get_db)):
    drug = db.query(Drug).filter(Drug.id == drug_id).first()
    if not drug:
        raise HTTPException(status_code=404, detail="Drug not found")
    db.delete(drug)
    db.commit()