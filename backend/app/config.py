from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # DATABASE_URL, SECRET_KEY va ADMIN_PASSWORD faqat .env dan olinadi: repo ochiq
    APP_ENV: str = "development"
    DATABASE_URL: str
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 10080  # 7 days
    ADMIN_EMAIL: str = "admin@ironex.com"
    ADMIN_PASSWORD: str
    ADMIN_USERNAME: str = "admin"
    CORS_ORIGINS: List[str] = [
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:80",
        "http://localhost:8080",
        "http://localhost",
    ]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        extra = "ignore"


settings = Settings()
