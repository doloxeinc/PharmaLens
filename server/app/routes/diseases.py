from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models.disease import Disease
from app.schemas.disease import DiseaseCreate, DiseaseResponse

router = APIRouter(prefix="/diseases", tags=["diseases"])


@router.get("/", response_model=List[DiseaseResponse])
def get_diseases(
    search:       Optional[str] = Query(None, description="Search by name or alias"),
    therapy_area: Optional[str] = Query(None),
    category:     Optional[str] = Query(None),
    page:         int = Query(1, ge=1),
    page_size:    int = Query(50, le=200),
    db:           Session = Depends(get_db),
):
    query = db.query(Disease)
    if search:
        q = f"%{search}%"
        query = query.filter(Disease.name.ilike(q) | Disease.aliases.ilike(q))
    if therapy_area:
        query = query.filter(Disease.therapy_area == therapy_area)
    if category:
        query = query.filter(Disease.category == category)
    offset = (page - 1) * page_size
    return query.offset(offset).limit(page_size).all()


@router.get("/filters", summary="Distinct filter values for diseases")
def get_disease_filters(db: Session = Depends(get_db)):
    return {
        "therapy_areas": [r[0] for r in db.query(Disease.therapy_area).distinct() if r[0]],
        "categories":    [r[0] for r in db.query(Disease.category).distinct() if r[0]],
    }


@router.get("/{disease_id}", response_model=DiseaseResponse)
def get_disease(disease_id: int, db: Session = Depends(get_db)):
    disease = db.query(Disease).filter(Disease.id == disease_id).first()
    if not disease:
        raise HTTPException(status_code=404, detail="Disease not found")
    return disease


@router.post("/", response_model=DiseaseResponse, status_code=201)
def create_disease(payload: DiseaseCreate, db: Session = Depends(get_db)):
    disease = Disease(**payload.model_dump())
    db.add(disease)
    db.commit()
    db.refresh(disease)
    return disease


@router.put("/{disease_id}", response_model=DiseaseResponse)
def update_disease(disease_id: int, payload: DiseaseCreate, db: Session = Depends(get_db)):
    disease = db.query(Disease).filter(Disease.id == disease_id).first()
    if not disease:
        raise HTTPException(status_code=404, detail="Disease not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(disease, field, value)
    db.commit()
    db.refresh(disease)
    return disease


@router.delete("/{disease_id}", status_code=204)
def delete_disease(disease_id: int, db: Session = Depends(get_db)):
    disease = db.query(Disease).filter(Disease.id == disease_id).first()
    if not disease:
        raise HTTPException(status_code=404, detail="Disease not found")
    db.delete(disease)
    db.commit()