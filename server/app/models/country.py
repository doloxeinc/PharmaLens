from sqlalchemy import Column, Integer, String, Float, JSON
from app.database import Base


class Country(Base):
    __tablename__ = "countries"

    id                      = Column(Integer, primary_key=True, index=True)
    name                    = Column(String, unique=True, index=True)
    iso                     = Column(String(4), unique=True, index=True)
    flag                    = Column(String)
    region                  = Column(String)
    sub_region              = Column(String)
    regulator               = Column(String)
    regulator_full          = Column(String)
    regulator_url           = Column(String)
    currency                = Column(String)
    gdp                     = Column(Float)
    healthcare_spend        = Column(Float)
    healthcare_spend_pct    = Column(Float)
    population              = Column(Float)          # millions
    approved_drugs          = Column(Integer)
    active_trials           = Column(Integer)
    companies_hq            = Column(Integer)
    market_size_2024        = Column(Float)
    market_size_2030        = Column(Float)
    cagr                    = Column(Float)
    generic_penetration     = Column(String)
    biosimilar_penetration  = Column(String)
    patient_access_score    = Column(Float)
    innovation_index        = Column(Float)
    approval_pathways       = Column(JSON)   # ["NDA", "BLA", ...]
    top_therapy_areas       = Column(JSON)   # ["Oncology", ...]
    recent_approvals        = Column(JSON)   # list of approval dicts
    active_trials_list      = Column(JSON)   # list of trial summary dicts
    trial_sites             = Column(JSON)   # list of site dicts
    top_companies           = Column(JSON)   # list of company dicts
    top_diseases            = Column(JSON)   # list of disease dicts
    recent_deals            = Column(JSON)   # list of deal dicts
    pricing_policy          = Column(String)
    reimbursement_system    = Column(String)
    patent_extension        = Column(String)
    regulatory_timeline     = Column(String)
    key_regulations         = Column(JSON)   # ["PMD Act", ...]
    market_access           = Column(String)
    manufacturing_sites     = Column(Integer)
    export_value            = Column(Float)
    import_value            = Column(Float)
    top_export_drugs        = Column(JSON)   # ["Velcade", ...]
    news_items              = Column(JSON)   # list of news dicts