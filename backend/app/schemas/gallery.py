from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime


class GalleryImageCreate(BaseModel):
    src: str
    title_en: str
    title_ru: Optional[str] = None
    title_uz: Optional[str] = None
    category: str
    description_en: Optional[str] = None
    description_ru: Optional[str] = None
    description_uz: Optional[str] = None
    is_active: bool = True
    order_index: int = 0


class GalleryImageUpdate(BaseModel):
    src: Optional[str] = None
    title_en: Optional[str] = None
    title_ru: Optional[str] = None
    title_uz: Optional[str] = None
    category: Optional[str] = None
    description_en: Optional[str] = None
    description_ru: Optional[str] = None
    description_uz: Optional[str] = None
    is_active: Optional[bool] = None
    order_index: Optional[int] = None


class GalleryImageResponse(GalleryImageCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
