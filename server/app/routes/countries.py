from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models.country import Country
from app.schemas.country import CountryCreate, CountryResponse

router = APIRouter(prefix="/countries", tags=["countries"])

@router.get("/countries/")
def get_countries(page_size: int = 100, db: Session = Depends(get_db)):
    countries = db.query(Country).limit(page_size).all()
    return countries   # or a list of schema dicts


@router.get("/", response_model=List[CountryResponse])
def get_countries(
    search:  Optional[str] = Query(None, description="Search by country name or ISO code"),
    region:  Optional[str] = Query(None),
    page:    int = Query(1, ge=1),
    page_size: int = Query(50, le=200),
    db:      Session = Depends(get_db),
):
    query = db.query(Country)
    if search:
        q = f"%{search}%"
        query = query.filter(Country.name.ilike(q) | Country.iso.ilike(q))
    if region:
        query = query.filter(Country.region == region)
    offset = (page - 1) * page_size
    return query.offset(offset).limit(page_size).all()


@router.get("/filters", summary="Distinct filter values for countries")
def get_country_filters(db: Session = Depends(get_db)):
    return {
        "regions": [r[0] for r in db.query(Country.region).distinct() if r[0]],
    }


@router.get("/{iso}", response_model=CountryResponse)
def get_country(iso: str, db: Session = Depends(get_db)):
    country = db.query(Country).filter(Country.iso == iso.upper()).first()
    if not country:
        raise HTTPException(status_code=404, detail="Country not found")
    return country


@router.post("/", response_model=CountryResponse, status_code=201)
def create_country(payload: CountryCreate, db: Session = Depends(get_db)):
    country = Country(**payload.model_dump())
    db.add(country)
    db.commit()
    db.refresh(country)
    return country


@router.put("/{iso}", response_model=CountryResponse)
def update_country(iso: str, payload: CountryCreate, db: Session = Depends(get_db)):
    country = db.query(Country).filter(Country.iso == iso.upper()).first()
    if not country:
        raise HTTPException(status_code=404, detail="Country not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(country, field, value)
    db.commit()
    db.refresh(country)
    return country


@router.delete("/{iso}", status_code=204)
def delete_country(iso: str, db: Session = Depends(get_db)):
    country = db.query(Country).filter(Country.iso == iso.upper()).first()
    if not country:
        raise HTTPException(status_code=404, detail="Country not found")
    db.delete(country)
    db.commit()