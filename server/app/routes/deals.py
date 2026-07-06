import requests
from fastapi import APIRouter, HTTPException

from app.config import DEALS_API_KEY, DEALS_API_BASE_URL
from app.mock_data.deals import MOCK_DEALS

router = APIRouter(prefix="/deals", tags=["deals"])


@router.get("/")
def get_deals():
    if DEALS_API_KEY and DEALS_API_BASE_URL:
        try:
            response = requests.get(
                DEALS_API_BASE_URL,
                headers={"Authorization": f"Bearer {DEALS_API_KEY}"},
                timeout=10,
            )
            response.raise_for_status()
            return response.json()
        except requests.RequestException as exc:
            raise HTTPException(status_code=502, detail=f"Deals provider request failed: {exc}")

    return MOCK_DEALS
