from pydantic import BaseModel
from typing import Optional, Dict
from uuid import UUID
from datetime import datetime


class AboutValueCreate(BaseModel):
    icon: str
    title_en: str
    title_ru: str
    title_uz: str
    description_en: str
    description_ru: str
    description_uz: str


class AboutValueUpdate(BaseModel):
    icon: Optional[str] = None
    title_en: Optional[str] = None
    title_ru: Optional[str] = None
    title_uz: Optional[str] = None
    description_en: Optional[str] = None
    description_ru: Optional[str] = None
    description_uz: Optional[str] = None


class AboutValuePublicResponse(BaseModel):
    id: UUID
    icon: str
    title: Dict[str, str]
    description: Dict[str, str]


class AboutValueAdminResponse(AboutValueCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
