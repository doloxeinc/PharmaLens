from sqlalchemy import Column, Integer, String, Boolean, JSON, Float
from app.database import Base


class Trial(Base):
    __tablename__ = "trials"

    id                       = Column(Integer, primary_key=True, index=True)
    nct_id                   = Column(String, unique=True, index=True)
    trial_title              = Column(String)
    official_title           = Column(String)
    status                   = Column(String, index=True)
    study_type               = Column(String)
    sponsor                  = Column(String, index=True)
    funder                   = Column(String)
    start_date               = Column(String)
    primary_completion_date  = Column(String)
    completion_date          = Column(String)
    planned_subjects         = Column(Integer)
    enrolled_subjects        = Column(Integer)
    gender                   = Column(String)
    min_age                  = Column(String)
    max_age                  = Column(String)
    countries                = Column(JSON)   # ["United States", "Germany"]
    phase                    = Column(String, index=True)
    intervention_type        = Column(String)
    drug_name                = Column(String, index=True)
    mesh_condition           = Column(String)
    keywords                 = Column(JSON)   # ["Melanoma", "PD-1"]
    has_results              = Column(Boolean, default=False)
    results_posted_date      = Column(String, nullable=True)
    results_url              = Column(String, nullable=True)
    trial_duration_months    = Column(Integer)
    healthy_volunteers       = Column(Boolean, default=False)
    collaborator             = Column(String)
    added_date               = Column(String)
    updated_date             = Column(String)
    last_updated             = Column(String)
    endpoint_classification  = Column(String)
    trial_outcome            = Column(String)

    # Related sub-data stored as JSON arrays for simplicity
    biomarkers               = Column(JSON, default=list)   # list of biomarker dicts
    locations                = Column(JSON, default=list)   # list of site dicts
    adverse_events           = Column(JSON, default=list)   # list of AE dicts
    participant_flow         = Column(JSON, default=list)   # list of milestone dicts
    investigators            = Column(JSON, default=list)   # list of investigator dicts