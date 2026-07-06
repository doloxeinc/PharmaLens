from app.routes.drugs import router as drugs_router
from app.routes.trials import router as trials_router
from app.routes.countries import router as countries_router
from app.routes.diseases import router as diseases_router
from app.routes.companies import router as companies_router
from app.routes.drug_data import router as drug_data_router
from app.routes.trial_data import router as trial_data_router

__all__ = [
    "drugs_router",
    "trials_router",
    "countries_router",
    "diseases_router",
    "companies_router",
    "drug_data_router",
    "trial_data_router",
]
