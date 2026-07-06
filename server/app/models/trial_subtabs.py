from sqlalchemy import Column, Integer, String
from app.database import Base


class TrialStudyDesign(Base):
    __tablename__ = "trial_study_designs"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    study_type = Column(String, index=True)
    phases = Column(String, index=True)
    allocation = Column(String)
    intervention_model = Column(String)
    primary_purpose = Column(String)
    masking = Column(String)
    who_masked = Column(String)
    enrollment_count = Column(String)
    enrollment_type = Column(String)
    patient_registry = Column(String)


class TrialIntervention(Base):
    __tablename__ = "trial_interventions"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    type = Column(String, index=True)
    name = Column(String, index=True)
    description = Column(String)
    arm_group_labels = Column(String)
    other_names = Column(String)


class TrialCollaborator(Base):
    __tablename__ = "trial_collaborators"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    collaborator_name = Column(String, index=True)
    collaborator_class = Column(String, index=True)


class TrialOutcome(Base):
    __tablename__ = "trial_outcomes"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    type = Column(String, index=True)
    title = Column(String, index=True)
    description = Column(String)
    created_on = Column(String)


class TrialBiomarker(Base):
    __tablename__ = "trial_biomarkers"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    normalized_name = Column(String, index=True)


class TrialInvestigator(Base):
    __tablename__ = "trial_investigators"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    name = Column(String, index=True)
    role = Column(String, index=True)
    phone = Column(String)
    email = Column(String)


class TrialClinicalSite(Base):
    __tablename__ = "trial_clinical_sites"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    facility = Column(String, index=True)
    status = Column(String, index=True)
    city = Column(String, index=True)
    state = Column(String, index=True)
    country = Column(String, index=True)
    zip = Column(String)
    latitude = Column(String)
    longitude = Column(String)


class TrialParticipantFlow(Base):
    __tablename__ = "trial_participant_flows"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    flow_id = Column(String, index=True)
    dw_group_id = Column(String)
    withdraw_reason = Column(String, index=True)
    count = Column(String)
    flow_group_id = Column(String)
    group_title = Column(String)
    group_description = Column(String)


class TrialAdverseEvent(Base):
    __tablename__ = "trial_adverse_events"

    id = Column(Integer, primary_key=True, index=True)
    nct_id = Column(String, index=True)
    ae_id = Column(String, index=True)
    freq_threshold = Column(String)
    time_frame = Column(String)
    group_id = Column(String)
    group_title = Column(String)
    group_desc = Column(String)
    deaths_affected = Column(String)
    deaths_at_risk = Column(String)
    serious_affected = Column(String)
    serious_at_risk = Column(String)
    other_affected = Column(String)
    other_at_risk = Column(String)
