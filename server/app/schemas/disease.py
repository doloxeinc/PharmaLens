from pydantic import BaseModel
from typing import Optional, List


class DiseaseBase(BaseModel):
    name:             str
    aliases:          Optional[str] = None
    icd10:            Optional[str] = None
    mesh_id:          Optional[str] = None
    therapy_area:     Optional[str] = None
    category:         Optional[str] = None
    prevalence:       Optional[str] = None
    incidence:        Optional[str] = None
    unmet_need:       Optional[str] = None
    market_size_2024: Optional[float] = None
    market_size_2030: Optional[float] = None
    cagr:             Optional[float] = None
    key_trials:       Optional[int] = None
    description:      Optional[str] = None
    key_companies:    Optional[List[str]] = None
    key_drugs:        Optional[List[str]] = None


class DiseaseCreate(DiseaseBase):
    pass


class DiseaseResponse(DiseaseBase):
    id: int

    class Config:
        from_attributes = True