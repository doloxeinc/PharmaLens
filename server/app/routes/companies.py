from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models.company import Company, CompanyStatement
from app.schemas.company import (
    CompanyCreate,
    CompanyResponse,
    CompanyStatementCreate,
    CompanyStatementResponse,
)

router = APIRouter(prefix="/companies", tags=["companies"])


@router.get("/", response_model=List[CompanyResponse])
def get_companies(
    search: Optional[str] = Query(None, description="Search by company name, country, email, or website"),
    entity_type: Optional[str] = Query(None),
    business_type: Optional[str] = Query(None),
    country: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(25, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Company)
    if search:
        q = f"%{search}%"
        query = query.filter(
            Company.company_name.ilike(q)
            | Company.country.ilike(q)
            | Company.email.ilike(q)
            | Company.website.ilike(q)
        )
    if entity_type:
        query = query.filter(Company.entity_type == entity_type)
    if business_type:
        query = query.filter(Company.business_type == business_type)
    if country:
        query = query.filter(Company.country.ilike(f"%{country}%"))

    offset = (page - 1) * page_size
    return query.offset(offset).limit(page_size).all()


@router.get("/filters")
def get_company_filters(db: Session = Depends(get_db)):
    return {
        "entity_types": [r[0] for r in db.query(Company.entity_type).distinct() if r[0]],
        "business_types": [r[0] for r in db.query(Company.business_type).distinct() if r[0]],
        "countries": [r[0] for r in db.query(Company.country).distinct() if r[0]],
        "statement_types": [r[0] for r in db.query(CompanyStatement.statement_type).distinct() if r[0]],
        "statement_years": [r[0] for r in db.query(CompanyStatement.year).distinct() if r[0]],
    }


@router.get("/statements", response_model=List[CompanyStatementResponse])
def get_company_statements(
    statement_type: Optional[str] = Query(None, description="company_financials, balance_sheet, or cash_flow"),
    company_name: Optional[str] = Query(None),
    year: Optional[int] = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(25, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(CompanyStatement)
    if statement_type:
        query = query.filter(CompanyStatement.statement_type == statement_type)
    if company_name:
        query = query.filter(CompanyStatement.company_name.ilike(f"%{company_name}%"))
    if year:
        query = query.filter(CompanyStatement.year == year)

    offset = (page - 1) * page_size
    return query.offset(offset).limit(page_size).all()


@router.get("/{company_id}", response_model=CompanyResponse)
def get_company(company_id: int, db: Session = Depends(get_db)):
    company = db.query(Company).filter(Company.id == company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    return company


@router.post("/", response_model=CompanyResponse, status_code=201)
def create_company(payload: CompanyCreate, db: Session = Depends(get_db)):
    company = Company(**payload.model_dump())
    db.add(company)
    db.commit()
    db.refresh(company)
    return company


@router.post("/statements", response_model=CompanyStatementResponse, status_code=201)
def create_company_statement(payload: CompanyStatementCreate, db: Session = Depends(get_db)):
    statement = CompanyStatement(**payload.model_dump())
    db.add(statement)
    db.commit()
    db.refresh(statement)
    return statement
