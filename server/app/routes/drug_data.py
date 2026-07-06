from fastapi import APIRouter, Depends, Query
from sqlalchemy import or_
from sqlalchemy.orm import Session
from typing import List, Optional, Type

from app.database import get_db
from app.models.drug_subtabs import (
    DrugDevelopment,
    DrugExpiry,
    DrugReviewDesignation,
    DrugSalesForecast,
)
from app.schemas.drug_subtabs import (
    DrugDevelopmentCreate,
    DrugDevelopmentResponse,
    DrugExpiryCreate,
    DrugExpiryResponse,
    DrugReviewDesignationCreate,
    DrugReviewDesignationResponse,
    DrugSalesForecastCreate,
    DrugSalesForecastResponse,
)

router = APIRouter(prefix="/drug-data", tags=["drug-data"])


def _list_rows(
    db: Session,
    model: Type,
    drug_name: Optional[str],
    search: Optional[str],
    page: int,
    page_size: int,
    search_fields: tuple[str, ...],
):
    query = db.query(model)
    if drug_name and hasattr(model, "drug_name"):
        query = query.filter(model.drug_name == drug_name)
    if search:
        q = f"%{search}%"
        filters = [getattr(model, field).ilike(q) for field in search_fields if hasattr(model, field)]
        if filters:
            query = query.filter(or_(*filters))
    offset = (page - 1) * page_size
    return query.offset(offset).limit(page_size).all()


@router.get("/development", response_model=List[DrugDevelopmentResponse])
def get_development(drug_name: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, DrugDevelopment, drug_name, search, page, page_size, ("drug_name", "company", "country", "brand_name", "indication", "stage"))


@router.post("/development", response_model=DrugDevelopmentResponse, status_code=201)
def create_development(payload: DrugDevelopmentCreate, db: Session = Depends(get_db)):
    row = DrugDevelopment(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/review-designations", response_model=List[DrugReviewDesignationResponse])
def get_review_designations(drug_name: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, DrugReviewDesignation, drug_name, search, page, page_size, ("drug_name", "brand_name", "company", "designation", "status", "indication"))


@router.post("/review-designations", response_model=DrugReviewDesignationResponse, status_code=201)
def create_review_designation(payload: DrugReviewDesignationCreate, db: Session = Depends(get_db)):
    row = DrugReviewDesignation(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/sales-forecasts", response_model=List[DrugSalesForecastResponse])
def get_sales_forecasts(drug_name: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, DrugSalesForecast, drug_name, search, page, page_size, ("drug_name", "company", "country", "brand_name", "key_therapy_area"))


@router.post("/sales-forecasts", response_model=DrugSalesForecastResponse, status_code=201)
def create_sales_forecast(payload: DrugSalesForecastCreate, db: Session = Depends(get_db)):
    row = DrugSalesForecast(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/expiries", response_model=List[DrugExpiryResponse])
def get_expiries(drug_name: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, DrugExpiry, drug_name, search, page, page_size, ("drug_name", "company", "country", "brand_name", "substance", "expiry_type"))


@router.post("/expiries", response_model=DrugExpiryResponse, status_code=201)
def create_expiry(payload: DrugExpiryCreate, db: Session = Depends(get_db)):
    row = DrugExpiry(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row
