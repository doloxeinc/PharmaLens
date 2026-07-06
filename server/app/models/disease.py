from sqlalchemy import Column, Integer, String, Float, JSON
from app.database import Base


class Disease(Base):
    __tablename__ = "diseases"

    id               = Column(Integer, primary_key=True, index=True)
    name             = Column(String, unique=True, index=True)
    aliases          = Column(String)
    icd10            = Column(String)
    mesh_id          = Column(String)
    therapy_area     = Column(String, index=True)
    category         = Column(String)
    prevalence       = Column(String)
    incidence        = Column(String)
    unmet_need       = Column(String)
    market_size_2024 = Column(Float)
    market_size_2030 = Column(Float)
    cagr             = Column(Float)
    key_trials       = Column(Integer)
    description      = Column(String)
    key_companies    = Column(JSON)   # ["Sanofi", "Regeneron"]
    key_drugs        = Column(JSON)   # ["dupilumab", "tralokinumab"]