"""Single source of truth for all external connection settings.

Values are read from server/.env (copy server/.env.example to get started).
Every module that talks to an external system (database, news provider,
deals provider, ...) should import its settings from here rather than
calling os.getenv() directly.
"""

import os

from dotenv import load_dotenv

load_dotenv()

# --- MSSQL Server connection (falls back to local SQLite when unset) ---
DB_HOST = os.getenv("DB_HOST")
DB_PORT = os.getenv("DB_PORT", "1433")
DB_NAME = os.getenv("DB_NAME")
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_DRIVER = os.getenv("DB_DRIVER", "ODBC Driver 18 for SQL Server")

# --- News provider (falls back to local mock data when unset) ---
NEWS_API_KEY = os.getenv("NEWS_API_KEY")
NEWS_API_BASE_URL = os.getenv("NEWS_API_BASE_URL")

# --- Deals provider (falls back to local mock data when unset) ---
DEALS_API_KEY = os.getenv("DEALS_API_KEY")
DEALS_API_BASE_URL = os.getenv("DEALS_API_BASE_URL")
