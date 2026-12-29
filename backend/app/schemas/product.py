from pydantic import BaseModel
from typing import List, Optional, Dict
from uuid import UUID
from datetime import datetime


class ProductCreate(BaseModel):
    name_en: str
    name_ru: str
    name_uz: str
    description_en: str
    description_ru: str
    description_uz: str
    category: str
    price: str
    image: Optional[str] = None
    specs: List[str] = []
    featured: bool = False
    is_active: bool = True
    order_index: int = 0


class ProductUpdate(BaseModel):
    name_en: Optional[str] = None
    name_ru: Optional[str] = None
    name_uz: Optional[str] = None
    description_en: Optional[str] = None
    description_ru: Optional[str] = None
    description_uz: Optional[str] = None
    category: Optional[str] = None
    price: Optional[str] = None
    image: Optional[str] = None
    specs: Optional[List[str]] = None
    featured: Optional[bool] = None
    is_active: Optional[bool] = None
    order_index: Optional[int] = None


class ProductPublicResponse(BaseModel):
    id: UUID
    name: Dict[str, str]
    description: Dict[str, str]
    category: str
    price: str
    image: Optional[str]
    specs: List[str]
    featured: bool
    is_active: bool
    order_index: int


class ProductAdminResponse(ProductCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
