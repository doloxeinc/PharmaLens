import requests
from fastapi import APIRouter, HTTPException

from app.config import NEWS_API_KEY, NEWS_API_BASE_URL
from app.mock_data.news import MOCK_NEWS

router = APIRouter(prefix="/news", tags=["news"])


@router.get("/")
def get_news():
    if NEWS_API_KEY and NEWS_API_BASE_URL:
        try:
            response = requests.get(
                NEWS_API_BASE_URL,
                headers={"Authorization": f"Bearer {NEWS_API_KEY}"},
                timeout=10,
            )
            response.raise_for_status()
            return response.json()
        except requests.RequestException as exc:
            raise HTTPException(status_code=502, detail=f"News provider request failed: {exc}")

    return MOCK_NEWS
