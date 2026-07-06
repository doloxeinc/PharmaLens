from sqlalchemy import Column, Integer, JSON, String
from app.database import Base


class DrugDevelopment(Base):
    __tablename__ = "drug_developments"

    id = Column(Integer, primary_key=True, index=True)
    drug_name = Column(String, index=True)
    company = Column(String, index=True)
    dev_company = Column(String, index=True)
    country = Column(String, index=True)
    brand_name = Column(String)
    indication = Column(String, index=True)
    stage = Column(String, index=True)
    specific_population = Column(String)
    age_groups = Column(String)
    therapy_line = Column(String)
    approval_path = Column(String)
    approval_date = Column(String)
    dosage_form = Column(String)
    route_of_admin = Column(String)


class DrugReviewDesignation(Base):
    __tablename__ = "drug_review_designations"

    id = Column(Integer, primary_key=True, index=True)
    drug_name = Column(String, index=True)
    brand_name = Column(String)
    company = Column(String, index=True)
    designation = Column(String, index=True)
    status = Column(String, index=True)
    designation_date = Column(String)
    approval_date = Column(String)
    indication = Column(String, index=True)
    pdufa_date = Column(String)


class DrugSalesForecast(Base):
    __tablename__ = "drug_sales_forecasts"

    id = Column(Integer, primary_key=True, index=True)
    drug_name = Column(String, index=True)
    company = Column(String, index=True)
    country = Column(String, index=True)
    brand_name = Column(String)
    key_therapy_area = Column(String, index=True)
    patent_expiry_date = Column(String)
    sales_by_year = Column(JSON, default=dict)


class DrugExpiry(Base):
    __tablename__ = "drug_expiries"

    id = Column(Integer, primary_key=True, index=True)
    drug_name = Column(String, index=True)
    company = Column(String, index=True)
    country = Column(String, index=True)
    brand_name = Column(String)
    substance = Column(String)
    patent_expiry_date = Column(String, index=True)
    exclusivity_expiry_date = Column(String)
    expiry_type = Column(String, index=True)
    source = Column(String)
