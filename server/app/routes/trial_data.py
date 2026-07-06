from fastapi import APIRouter, Depends, Query
from sqlalchemy import or_
from sqlalchemy.orm import Session
from typing import List, Optional, Type

from app.database import get_db
from app.models.trial_subtabs import (
    TrialAdverseEvent,
    TrialBiomarker,
    TrialClinicalSite,
    TrialCollaborator,
    TrialIntervention,
    TrialInvestigator,
    TrialOutcome,
    TrialParticipantFlow,
    TrialStudyDesign,
)
from app.schemas.trial_subtabs import (
    TrialAdverseEventCreate,
    TrialAdverseEventResponse,
    TrialBiomarkerCreate,
    TrialBiomarkerResponse,
    TrialClinicalSiteCreate,
    TrialClinicalSiteResponse,
    TrialCollaboratorCreate,
    TrialCollaboratorResponse,
    TrialInterventionCreate,
    TrialInterventionResponse,
    TrialInvestigatorCreate,
    TrialInvestigatorResponse,
    TrialOutcomeCreate,
    TrialOutcomeResponse,
    TrialParticipantFlowCreate,
    TrialParticipantFlowResponse,
    TrialStudyDesignCreate,
    TrialStudyDesignResponse,
)

router = APIRouter(prefix="/trial-data", tags=["trial-data"])


def _list_rows(
    db: Session,
    model: Type,
    nct_id: Optional[str],
    search: Optional[str],
    page: int,
    page_size: int,
    search_fields: tuple[str, ...],
):
    query = db.query(model)
    if nct_id:
        query = query.filter(model.nct_id == nct_id)
    if search:
        q = f"%{search}%"
        filters = [getattr(model, field).ilike(q) for field in search_fields if hasattr(model, field)]
        if filters:
            query = query.filter(or_(*filters))
    offset = (page - 1) * page_size
    return query.offset(offset).limit(page_size).all()


@router.get("/study-design", response_model=List[TrialStudyDesignResponse])
def get_study_designs(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialStudyDesign, nct_id, search, page, page_size, ("study_type", "phases", "primary_purpose"))


@router.post("/study-design", response_model=TrialStudyDesignResponse, status_code=201)
def create_study_design(payload: TrialStudyDesignCreate, db: Session = Depends(get_db)):
    row = TrialStudyDesign(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/interventions", response_model=List[TrialInterventionResponse])
def get_interventions(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialIntervention, nct_id, search, page, page_size, ("type", "name", "description", "other_names"))


@router.post("/interventions", response_model=TrialInterventionResponse, status_code=201)
def create_intervention(payload: TrialInterventionCreate, db: Session = Depends(get_db)):
    row = TrialIntervention(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/collaborators", response_model=List[TrialCollaboratorResponse])
def get_collaborators(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialCollaborator, nct_id, search, page, page_size, ("collaborator_name", "collaborator_class"))


@router.post("/collaborators", response_model=TrialCollaboratorResponse, status_code=201)
def create_collaborator(payload: TrialCollaboratorCreate, db: Session = Depends(get_db)):
    row = TrialCollaborator(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/outcomes", response_model=List[TrialOutcomeResponse])
def get_outcomes(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialOutcome, nct_id, search, page, page_size, ("type", "title", "description"))


@router.post("/outcomes", response_model=TrialOutcomeResponse, status_code=201)
def create_outcome(payload: TrialOutcomeCreate, db: Session = Depends(get_db)):
    row = TrialOutcome(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/biomarkers", response_model=List[TrialBiomarkerResponse])
def get_biomarkers(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialBiomarker, nct_id, search, page, page_size, ("normalized_name",))


@router.post("/biomarkers", response_model=TrialBiomarkerResponse, status_code=201)
def create_biomarker(payload: TrialBiomarkerCreate, db: Session = Depends(get_db)):
    row = TrialBiomarker(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/investigators", response_model=List[TrialInvestigatorResponse])
def get_investigators(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialInvestigator, nct_id, search, page, page_size, ("name", "role", "email", "phone"))


@router.post("/investigators", response_model=TrialInvestigatorResponse, status_code=201)
def create_investigator(payload: TrialInvestigatorCreate, db: Session = Depends(get_db)):
    row = TrialInvestigator(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/clinical-sites", response_model=List[TrialClinicalSiteResponse])
def get_clinical_sites(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialClinicalSite, nct_id, search, page, page_size, ("facility", "city", "state", "country", "status"))


@router.post("/clinical-sites", response_model=TrialClinicalSiteResponse, status_code=201)
def create_clinical_site(payload: TrialClinicalSiteCreate, db: Session = Depends(get_db)):
    row = TrialClinicalSite(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/participant-flow", response_model=List[TrialParticipantFlowResponse])
def get_participant_flow(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialParticipantFlow, nct_id, search, page, page_size, ("flow_id", "withdraw_reason", "group_title", "group_description"))


@router.post("/participant-flow", response_model=TrialParticipantFlowResponse, status_code=201)
def create_participant_flow(payload: TrialParticipantFlowCreate, db: Session = Depends(get_db)):
    row = TrialParticipantFlow(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/adverse-events", response_model=List[TrialAdverseEventResponse])
def get_adverse_events(nct_id: Optional[str] = None, search: Optional[str] = None, page: int = Query(1, ge=1), page_size: int = Query(25, ge=1, le=100), db: Session = Depends(get_db)):
    return _list_rows(db, TrialAdverseEvent, nct_id, search, page, page_size, ("ae_id", "time_frame", "group_title", "group_desc"))


@router.post("/adverse-events", response_model=TrialAdverseEventResponse, status_code=201)
def create_adverse_event(payload: TrialAdverseEventCreate, db: Session = Depends(get_db)):
    row = TrialAdverseEvent(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row
