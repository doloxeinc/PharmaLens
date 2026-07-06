from pydantic import BaseModel
from typing import Optional


class OrmModel(BaseModel):
    class Config:
        from_attributes = True


class TrialStudyDesignBase(BaseModel):
    nct_id: Optional[str] = None
    study_type: Optional[str] = None
    phases: Optional[str] = None
    allocation: Optional[str] = None
    intervention_model: Optional[str] = None
    primary_purpose: Optional[str] = None
    masking: Optional[str] = None
    who_masked: Optional[str] = None
    enrollment_count: Optional[str] = None
    enrollment_type: Optional[str] = None
    patient_registry: Optional[str] = None


class TrialStudyDesignCreate(TrialStudyDesignBase):
    pass


class TrialStudyDesignResponse(TrialStudyDesignBase, OrmModel):
    id: int


class TrialInterventionBase(BaseModel):
    nct_id: Optional[str] = None
    type: Optional[str] = None
    name: Optional[str] = None
    description: Optional[str] = None
    arm_group_labels: Optional[str] = None
    other_names: Optional[str] = None


class TrialInterventionCreate(TrialInterventionBase):
    pass


class TrialInterventionResponse(TrialInterventionBase, OrmModel):
    id: int


class TrialCollaboratorBase(BaseModel):
    nct_id: Optional[str] = None
    collaborator_name: Optional[str] = None
    collaborator_class: Optional[str] = None


class TrialCollaboratorCreate(TrialCollaboratorBase):
    pass


class TrialCollaboratorResponse(TrialCollaboratorBase, OrmModel):
    id: int


class TrialOutcomeBase(BaseModel):
    nct_id: Optional[str] = None
    type: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    created_on: Optional[str] = None


class TrialOutcomeCreate(TrialOutcomeBase):
    pass


class TrialOutcomeResponse(TrialOutcomeBase, OrmModel):
    id: int


class TrialBiomarkerBase(BaseModel):
    nct_id: Optional[str] = None
    normalized_name: Optional[str] = None


class TrialBiomarkerCreate(TrialBiomarkerBase):
    pass


class TrialBiomarkerResponse(TrialBiomarkerBase, OrmModel):
    id: int


class TrialInvestigatorBase(BaseModel):
    nct_id: Optional[str] = None
    name: Optional[str] = None
    role: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None


class TrialInvestigatorCreate(TrialInvestigatorBase):
    pass


class TrialInvestigatorResponse(TrialInvestigatorBase, OrmModel):
    id: int


class TrialClinicalSiteBase(BaseModel):
    nct_id: Optional[str] = None
    facility: Optional[str] = None
    status: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    country: Optional[str] = None
    zip: Optional[str] = None
    latitude: Optional[str] = None
    longitude: Optional[str] = None


class TrialClinicalSiteCreate(TrialClinicalSiteBase):
    pass


class TrialClinicalSiteResponse(TrialClinicalSiteBase, OrmModel):
    id: int


class TrialParticipantFlowBase(BaseModel):
    nct_id: Optional[str] = None
    flow_id: Optional[str] = None
    dw_group_id: Optional[str] = None
    withdraw_reason: Optional[str] = None
    count: Optional[str] = None
    flow_group_id: Optional[str] = None
    group_title: Optional[str] = None
    group_description: Optional[str] = None


class TrialParticipantFlowCreate(TrialParticipantFlowBase):
    pass


class TrialParticipantFlowResponse(TrialParticipantFlowBase, OrmModel):
    id: int


class TrialAdverseEventBase(BaseModel):
    nct_id: Optional[str] = None
    ae_id: Optional[str] = None
    freq_threshold: Optional[str] = None
    time_frame: Optional[str] = None
    group_id: Optional[str] = None
    group_title: Optional[str] = None
    group_desc: Optional[str] = None
    deaths_affected: Optional[str] = None
    deaths_at_risk: Optional[str] = None
    serious_affected: Optional[str] = None
    serious_at_risk: Optional[str] = None
    other_affected: Optional[str] = None
    other_at_risk: Optional[str] = None


class TrialAdverseEventCreate(TrialAdverseEventBase):
    pass


class TrialAdverseEventResponse(TrialAdverseEventBase, OrmModel):
    id: int
