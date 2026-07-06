from pydantic import BaseModel
from typing import Any, Dict, Optional


class OrmModel(BaseModel):
    class Config:
        from_attributes = True


class DrugDevelopmentBase(BaseModel):
    drug_name: Optional[str] = None
    company: Optional[str] = None
    dev_company: Optional[str] = None
    country: Optional[str] = None
    brand_name: Optional[str] = None
    indication: Optional[str] = None
    stage: Optional[str] = None
    specific_population: Optional[str] = None
    age_groups: Optional[str] = None
    therapy_line: Optional[str] = None
    approval_path: Optional[str] = None
    approval_date: Optional[str] = None
    dosage_form: Optional[str] = None
    route_of_admin: Optional[str] = None


class DrugDevelopmentCreate(DrugDevelopmentBase):
    pass


class DrugDevelopmentResponse(DrugDevelopmentBase, OrmModel):
    id: int


class DrugReviewDesignationBase(BaseModel):
    drug_name: Optional[str] = None
    brand_name: Optional[str] = None
    company: Optional[str] = None
    designation: Optional[str] = None
    status: Optional[str] = None
    designation_date: Optional[str] = None
    approval_date: Optional[str] = None
    indication: Optional[str] = None
    pdufa_date: Optional[str] = None


class DrugReviewDesignationCreate(DrugReviewDesignationBase):
    pass


class DrugReviewDesignationResponse(DrugReviewDesignationBase, OrmModel):
    id: int


class DrugSalesForecastBase(BaseModel):
    drug_name: Optional[str] = None
    company: Optional[str] = None
    country: Optional[str] = None
    brand_name: Optional[str] = None
    key_therapy_area: Optional[str] = None
    patent_expiry_date: Optional[str] = None
    sales_by_year: Optional[Dict[str, Any]] = None


class DrugSalesForecastCreate(DrugSalesForecastBase):
    pass


class DrugSalesForecastResponse(DrugSalesForecastBase, OrmModel):
    id: int


class DrugExpiryBase(BaseModel):
    drug_name: Optional[str] = None
    company: Optional[str] = None
    country: Optional[str] = None
    brand_name: Optional[str] = None
    substance: Optional[str] = None
    patent_expiry_date: Optional[str] = None
    exclusivity_expiry_date: Optional[str] = None
    expiry_type: Optional[str] = None
    source: Optional[str] = None


class DrugExpiryCreate(DrugExpiryBase):
    pass


class DrugExpiryResponse(DrugExpiryBase, OrmModel):
    id: int
