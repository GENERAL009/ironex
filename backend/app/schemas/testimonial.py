from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime


class TestimonialCreate(BaseModel):
    name: str
    company: str
    role_en: str
    role_ru: Optional[str] = None
    role_uz: Optional[str] = None
    rating: int = 5
    text_en: str
    text_ru: Optional[str] = None
    text_uz: Optional[str] = None
    is_active: bool = True
    order_index: int = 0


class TestimonialUpdate(BaseModel):
    name: Optional[str] = None
    company: Optional[str] = None
    role_en: Optional[str] = None
    role_ru: Optional[str] = None
    role_uz: Optional[str] = None
    rating: Optional[int] = None
    text_en: Optional[str] = None
    text_ru: Optional[str] = None
    text_uz: Optional[str] = None
    is_active: Optional[bool] = None
    order_index: Optional[int] = None


class TestimonialResponse(TestimonialCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
