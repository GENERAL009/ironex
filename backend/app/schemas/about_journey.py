from pydantic import BaseModel
from typing import List, Optional, Dict
from uuid import UUID
from datetime import datetime


class AboutJourneyCreate(BaseModel):
    title_en: str
    title_ru: str
    title_uz: str
    description_en: str
    description_ru: str
    description_uz: str
    year: int


class AboutJourneyUpdate(BaseModel):
    title_en: Optional[str] = None
    title_ru: Optional[str] = None
    title_uz: Optional[str] = None
    description_en: Optional[str] = None
    description_ru: Optional[str] = None
    description_uz: Optional[str] = None
    year: int


class AboutJourneyPublicResponse(BaseModel):
    id: UUID
    title: Dict[str, str]
    description: Dict[str, str]
    year: int


class AboutJourneyAdminResponse(AboutJourneyCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
