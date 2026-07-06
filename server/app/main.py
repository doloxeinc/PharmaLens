from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.drugs import router as drugs_router
from app.routes.trials import router as trials_router
from app.routes.countries import router as countries_router
from app.routes.diseases import router as diseases_router
from app.routes.companies import router as companies_router
from app.routes.drug_data import router as drug_data_router
from app.routes.trial_data import router as trial_data_router
from app.routes.news import router as news_router
from app.routes.deals import router as deals_router

from app.database import Base, SessionLocal, engine, ensure_columns
from app.seed_database import seed_database
from app import models  # ensures all models are registered

Base.metadata.create_all(bind=engine)
ensure_columns(
    "drugs",
    {
        "generic_name": "VARCHAR",
        "drug_type": "VARCHAR",
        "technology": "VARCHAR",
        "originator": "VARCHAR",
        "atc": "VARCHAR",
        "partner": "VARCHAR",
    },
)

with SessionLocal() as db:
    seed_database(db)

app = FastAPI(title="PharmaLens API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(drugs_router)
app.include_router(trials_router)
app.include_router(countries_router)
app.include_router(diseases_router)
app.include_router(companies_router)
app.include_router(drug_data_router)
app.include_router(trial_data_router)
app.include_router(news_router)
app.include_router(deals_router)

@app.get("/")
def root():
    return {"message": "PharmaLens API is running"}
