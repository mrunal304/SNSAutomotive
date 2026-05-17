"""
Database configuration — ready for MySQL.

Current state:  mock data (in-memory) via mock_data.py
Future state:   swap DATABASE_URL to MySQL and uncomment the
                SQLAlchemy session code below. No frontend changes needed.

To connect MySQL later:
    1. pip install mysqlclient (or aiomysql / pymysql)
    2. Set DATABASE_URL = "mysql+mysqlconnector://user:pass@host/dbname"
    3. Replace service functions to query via `get_db()` session
    4. Run: alembic upgrade head  (or models.Base.metadata.create_all)
"""

import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# ── Configuration ────────────────────────────────────────────────────────────
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "sqlite:///./sns_automotive_dev.db"   # dev fallback; replace with MySQL URL
)

# ── Engine ───────────────────────────────────────────────────────────────────
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {},
    pool_pre_ping=True,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# ── Dependency (inject into route handlers) ──────────────────────────────────
def get_db():
    """FastAPI dependency — yields a DB session per request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
