from pydantic import BaseModel
from typing import Dict, Optional
from uuid import UUID
from datetime import datetime


class ProductCategoryCreate(BaseModel):
    name_en: str
    name_ru: str
    name_uz: str


class ProductCategoryUpdate(BaseModel):
    name_en: Optional[str] = None
    name_ru: Optional[str] = None
    name_uz: Optional[str] = None


class ProductCategoryPublicResponse(BaseModel):
    id: UUID
    slug: str
    name: Dict[str, str]
    order_index: int
    is_active: bool


class ProductCategoryAdminResponse(BaseModel):
    id: UUID
    slug: str
    name_en: str
    name_ru: str
    name_uz: str
    order_index: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
