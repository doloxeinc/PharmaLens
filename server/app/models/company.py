from sqlalchemy import Column, Float, Integer, JSON, String
from app.database import Base


class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String, index=True)
    entity_type = Column(String, index=True)
    business_type = Column(String, index=True)
    country = Column(String, index=True)
    employees = Column(Integer)
    inc_year = Column(String)
    market_cap = Column(Float)
    phone = Column(String)
    email = Column(String)
    website = Column(String)


class CompanyStatement(Base):
    __tablename__ = "company_statements"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String, index=True)
    currency = Column(String)
    statement_type = Column(String, index=True)
    year = Column(Integer, index=True)
    metrics = Column(JSON, default=dict)
