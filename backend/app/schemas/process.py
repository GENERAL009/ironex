from pydantic import BaseModel
from typing import Optional, Dict
from uuid import UUID
from datetime import datetime


class ProcessCreate(BaseModel):
    step: int
    title_en: str
    title_ru: str
    title_uz: str
    description_en: str
    description_ru: str
    description_uz: str


class ProcessUpdate(BaseModel):
    step: Optional[int] = None
    title_en: Optional[str] = None
    title_ru: Optional[str] = None
    title_uz: Optional[str] = None
    description_en: Optional[str] = None
    description_ru: Optional[str] = None
    description_uz: Optional[str] = None


class ProcessPublicResponse(BaseModel):
    id: UUID
    step: int
    title: Dict[str, str]
    description: Dict[str, str]


class ProcessAdminResponse(ProcessCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
