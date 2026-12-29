from pydantic import BaseModel
from typing import List, Optional, Dict
from uuid import UUID
from datetime import datetime


class AboutMissionCreate(BaseModel):
    title_en: str
    title_ru: str
    title_uz: str
    text_en: str
    text_ru: str
    text_uz: str
    icon: str


class AboutMissionUpdate(BaseModel):
    title_en: Optional[str] = None
    title_ru: Optional[str] = None
    title_uz: Optional[str] = None
    text_en: Optional[str] = None
    text_ru: Optional[str] = None
    text_uz: Optional[str] = None
    icon: Optional[str] = None


class AboutMissionPublicResponse(BaseModel):
    id: UUID
    title: Dict[str, str]
    text: Dict[str, str]
    icon: str


class AboutMissionAdminResponse(AboutMissionCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
