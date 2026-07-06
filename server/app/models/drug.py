from sqlalchemy import Column, Integer, String, Boolean, JSON
from app.database import Base

class Drug(Base):
    __tablename__ = "drugs"

    id               = Column(Integer, primary_key=True)
    drug_name        = Column(String, index=True)
    generic_name     = Column(String, index=True)
    brand_name       = Column(String)
    company          = Column(String)
    dev_company      = Column(String)
    country          = Column(String)
    indication       = Column(String)
    stage            = Column(String)
    molecule_nature  = Column(String)
    target           = Column(String)
    mechanism        = Column(String)
    drug_type        = Column(String)
    therapy_area     = Column(String)
    innovation       = Column(String)
    first_in_class   = Column(Boolean, default=False)
    technology       = Column(String)
    originator       = Column(String)
    atc              = Column(String)
    patent_expiry    = Column(String)
    partner          = Column(String)
    sales            = Column(JSON)       # {"2021": 6207, "2022": 8292}
    designations     = Column(JSON)       # ["Priority Review", "Orphan Drug"]
    description      = Column(String)
