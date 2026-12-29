from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime


class GalleryImageCreate(BaseModel):
    src: str
    title: str
    category: str
    description: Optional[str] = None
    is_active: bool = True
    order_index: int = 0


class GalleryImageUpdate(BaseModel):
    src: Optional[str] = None
    title: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    is_active: Optional[bool] = None
    order_index: Optional[int] = None


class GalleryImageResponse(GalleryImageCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
