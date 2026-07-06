from pydantic import BaseModel
from typing import Optional, List, Dict, Any


class DrugBase(BaseModel):
    drug_name:       str
    generic_name:    Optional[str] = None
    brand_name:      Optional[str] = None
    company:         Optional[str] = None
    dev_company:     Optional[str] = None
    country:         Optional[str] = None
    indication:      Optional[str] = None
    stage:           Optional[str] = None
    molecule_nature: Optional[str] = None
    target:          Optional[str] = None
    mechanism:       Optional[str] = None
    drug_type:       Optional[str] = None
    therapy_area:    Optional[str] = None
    innovation:      Optional[str] = None
    first_in_class:  Optional[bool] = False
    technology:      Optional[str] = None
    originator:      Optional[str] = None
    atc:             Optional[str] = None
    description:     Optional[str] = None
    patent_expiry:   Optional[str] = None
    partner:         Optional[str] = None
    sales:           Optional[Dict[str, Any]] = None
    designations:    Optional[List[str]] = None


class DrugCreate(DrugBase):
    pass


class DrugResponse(DrugBase):
    id: int

    class Config:
        from_attributes = True