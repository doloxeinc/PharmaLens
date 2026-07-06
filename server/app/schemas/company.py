from pydantic import BaseModel
from typing import Any, Dict, Optional


class CompanyBase(BaseModel):
    company_name: Optional[str] = None
    entity_type: Optional[str] = None
    business_type: Optional[str] = None
    country: Optional[str] = None
    employees: Optional[int] = None
    inc_year: Optional[str] = None
    market_cap: Optional[float] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None


class CompanyCreate(CompanyBase):
    pass


class CompanyResponse(CompanyBase):
    id: int

    class Config:
        from_attributes = True


class CompanyStatementBase(BaseModel):
    company_name: Optional[str] = None
    currency: Optional[str] = None
    statement_type: Optional[str] = None
    year: Optional[int] = None
    metrics: Optional[Dict[str, Any]] = None


class CompanyStatementCreate(CompanyStatementBase):
    pass


class CompanyStatementResponse(CompanyStatementBase):
    id: int

    class Config:
        from_attributes = True
