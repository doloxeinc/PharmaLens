from pydantic import BaseModel
from typing import Optional, List, Any


class CountryBase(BaseModel):
    name:                   str
    iso:                    str
    flag:                   Optional[str] = None
    region:                 Optional[str] = None
    sub_region:             Optional[str] = None
    regulator:              Optional[str] = None
    regulator_full:         Optional[str] = None
    regulator_url:          Optional[str] = None
    currency:               Optional[str] = None
    gdp:                    Optional[float] = None
    healthcare_spend:       Optional[float] = None
    healthcare_spend_pct:   Optional[float] = None
    population:             Optional[float] = None
    approved_drugs:         Optional[int] = None
    active_trials:          Optional[int] = None
    companies_hq:           Optional[int] = None
    market_size_2024:       Optional[float] = None
    market_size_2030:       Optional[float] = None
    cagr:                   Optional[float] = None
    generic_penetration:    Optional[str] = None
    biosimilar_penetration: Optional[str] = None
    patient_access_score:   Optional[float] = None
    innovation_index:       Optional[float] = None
    approval_pathways:      Optional[List[str]] = None
    top_therapy_areas:      Optional[List[str]] = None
    recent_approvals:       Optional[List[Any]] = None
    active_trials_list:     Optional[List[Any]] = None
    trial_sites:            Optional[List[Any]] = None
    top_companies:          Optional[List[Any]] = None
    top_diseases:           Optional[List[Any]] = None
    recent_deals:           Optional[List[Any]] = None
    pricing_policy:         Optional[str] = None
    reimbursement_system:   Optional[str] = None
    patent_extension:       Optional[str] = None
    regulatory_timeline:    Optional[str] = None
    key_regulations:        Optional[List[str]] = None
    market_access:          Optional[str] = None
    manufacturing_sites:    Optional[int] = None
    export_value:           Optional[float] = None
    import_value:           Optional[float] = None
    top_export_drugs:       Optional[List[str]] = None
    news_items:             Optional[List[Any]] = None


class CountryCreate(CountryBase):
    pass


class CountryResponse(CountryBase):
    id: int

    class Config:
        from_attributes = True