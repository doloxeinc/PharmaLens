import json
import re
from pathlib import Path

from sqlalchemy import and_
from sqlalchemy.orm import Session

from app.models.company import Company, CompanyStatement
from app.models.country import Country
from app.models.disease import Disease
from app.models.drug import Drug
from app.models.drug_subtabs import (
    DrugDevelopment,
    DrugExpiry,
    DrugReviewDesignation,
    DrugSalesForecast,
)
from app.models.trial import Trial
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

SEED_PATH = Path(__file__).resolve().parent / "seed" / "pharmalens_seed.json"


def camel_to_snake(value: str) -> str:
    value = re.sub(r"(.)([A-Z][a-z]+)", r"\1_\2", value)
    value = re.sub(r"([a-z0-9])([A-Z])", r"\1_\2", value)
    return re.sub(r"([a-zA-Z])([0-9])", r"\1_\2", value).lower()


def normalize_row(row: dict) -> dict:
    normalized = {camel_to_snake(key): value for key, value in row.items() if key != "id"}
    if "icd_10" in normalized:
        normalized["icd10"] = normalized.pop("icd_10")
    return normalized


def to_float(value):
    if value in (None, ""):
        return None
    if isinstance(value, (int, float)):
        return float(value)
    try:
        return float(str(value).replace(",", ""))
    except ValueError:
        return None


def load_seed_data() -> dict:
    with SEED_PATH.open() as file:
        return json.load(file)


def upsert(db: Session, model, row: dict, key_fields: tuple[str, ...]):
    filters = [getattr(model, field) == row.get(field) for field in key_fields]
    existing = db.query(model).filter(and_(*filters)).first()
    if existing:
        for field, value in row.items():
            setattr(existing, field, value)
        return existing
    record = model(**row)
    db.add(record)
    return record


def seed_database(db: Session):
    seeded_models = (Drug, Trial, Country, Disease, Company)
    if all(db.query(model).first() for model in seeded_models):
        return

    seed = load_seed_data()

    for row in seed["DRUGS"]:
        upsert(db, Drug, normalize_row(row), ("drug_name", "brand_name", "company"))

    for row in seed["DEVELOPMENT_ROWS"]:
        upsert(db, DrugDevelopment, normalize_row(row), ("drug_name", "country", "indication", "approval_date"))

    for row in seed["REVIEW_DESIGNATION_ROWS"]:
        upsert(db, DrugReviewDesignation, normalize_row(row), ("drug_name", "designation", "designation_date", "indication"))

    for row in seed["SALES_FORECAST_BASE_ROWS"]:
        normalized = normalize_row(row)
        normalized["sales_by_year"] = normalized.pop("sales", {})
        upsert(db, DrugSalesForecast, normalized, ("drug_name", "country", "brand_name"))

    for row in seed["DRUG_EXPIRY_ROWS"]:
        normalized = normalize_row(row)
        normalized["patent_expiry_date"] = normalized.pop("patent_expiry", "")
        normalized["source"] = normalized.pop("patent_number", "")
        normalized["expiry_type"] = normalized.pop("patent_type", "")
        upsert(db, DrugExpiry, normalized, ("drug_name", "country", "source", "patent_expiry_date"))

    trial_rows = {row["nctId"]: row for row in seed["TRIAL_SUBTAB_ROWS"]["Basic"]}
    trial_rows.update({row["nctId"]: row for row in seed["TRIALS"]})
    for row in trial_rows.values():
        upsert(db, Trial, normalize_row(row), ("nct_id",))

    trial_table_map = {
        "Study Design": (TrialStudyDesign, ("nct_id", "study_type", "phases", "primary_purpose")),
        "Interventions": (TrialIntervention, ("nct_id", "type", "name")),
        "Collaborators": (TrialCollaborator, ("nct_id", "collaborator_name")),
        "Outcomes": (TrialOutcome, ("nct_id", "type", "title")),
        "BioMarkers": (TrialBiomarker, ("nct_id", "normalized_name")),
        "Investigators": (TrialInvestigator, ("nct_id", "name", "role")),
        "Clinical Sites": (TrialClinicalSite, ("nct_id", "facility", "city", "country")),
        "Participant Flow": (TrialParticipantFlow, ("nct_id", "flow_id", "dw_group_id", "withdraw_reason")),
        "Adverse Events": (TrialAdverseEvent, ("nct_id", "ae_id", "group_id")),
    }
    for tab, (model, keys) in trial_table_map.items():
        for row in seed["TRIAL_SUBTAB_ROWS"][tab]:
            upsert(db, model, normalize_row(row), keys)

    for row in seed["COUNTRIES"]:
        upsert(db, Country, normalize_row(row), ("iso",))

    for row in seed["DISEASES"]:
        upsert(db, Disease, normalize_row(row), ("name",))

    for row in seed["COMPANY_BASE_ROWS"]:
        normalized = normalize_row(row)
        normalized["market_cap"] = to_float(normalized.get("market_cap"))
        upsert(db, Company, normalized, ("company_name",))

    statement_sources = {
        "company_financials": seed["COMPANY_FINANCE_ROWS"],
        "balance_sheet": seed["COMPANY_BALANCE_ROWS"],
        "cash_flow": seed["COMPANY_CASH_ROWS"],
    }
    for statement_type, rows in statement_sources.items():
        for row in rows:
            for year, metrics in row.get("years", {}).items():
                statement = {
                    "company_name": row.get("companyName"),
                    "currency": row.get("currency", ""),
                    "statement_type": statement_type,
                    "year": int(year),
                    "metrics": metrics,
                }
                upsert(db, CompanyStatement, statement, ("company_name", "statement_type", "year"))

    db.commit()
