from pydantic import BaseModel
from typing import Optional, List, Any


class TrialBase(BaseModel):
    nct_id:                  str
    trial_title:             Optional[str] = None
    official_title:          Optional[str] = None
    status:                  Optional[str] = None
    study_type:              Optional[str] = None
    sponsor:                 Optional[str] = None
    funder:                  Optional[str] = None
    start_date:              Optional[str] = None
    primary_completion_date: Optional[str] = None
    completion_date:         Optional[str] = None
    planned_subjects:        Optional[int] = None
    enrolled_subjects:       Optional[int] = None
    gender:                  Optional[str] = None
    min_age:                 Optional[str] = None
    max_age:                 Optional[str] = None
    countries:               Optional[List[str]] = None
    phase:                   Optional[str] = None
    intervention_type:       Optional[str] = None
    drug_name:               Optional[str] = None
    mesh_condition:          Optional[str] = None
    keywords:                Optional[List[str]] = None
    has_results:             Optional[bool] = False
    results_posted_date:     Optional[str] = None
    results_url:             Optional[str] = None
    trial_duration_months:   Optional[int] = None
    healthy_volunteers:      Optional[bool] = False
    collaborator:            Optional[str] = None
    added_date:              Optional[str] = None
    updated_date:            Optional[str] = None
    last_updated:            Optional[str] = None
    endpoint_classification: Optional[str] = None
    trial_outcome:           Optional[str] = None
    biomarkers:              Optional[List[Any]] = None
    locations:               Optional[List[Any]] = None
    adverse_events:          Optional[List[Any]] = None
    participant_flow:        Optional[List[Any]] = None
    investigators:           Optional[List[Any]] = None


class TrialCreate(TrialBase):
    pass


class TrialResponse(TrialBase):
    id: int

    class Config:
        from_attributes = True