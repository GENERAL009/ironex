from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime


class TestimonialCreate(BaseModel):
    name: str
    company: str
    role: str
    rating: int = 5
    text: str
    is_active: bool = True
    order_index: int = 0


class TestimonialUpdate(BaseModel):
    name: Optional[str] = None
    company: Optional[str] = None
    role: Optional[str] = None
    rating: Optional[int] = None
    text: Optional[str] = None
    is_active: Optional[bool] = None
    order_index: Optional[int] = None


class TestimonialResponse(TestimonialCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
