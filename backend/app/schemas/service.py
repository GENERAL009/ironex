from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from uuid import UUID
from datetime import datetime


class ServiceCreate(BaseModel):
    title_en: str
    title_ru: str
    title_uz: str
    tagline_en: Optional[str] = None
    tagline_ru: Optional[str] = None
    tagline_uz: Optional[str] = None
    description_en: str
    description_ru: str
    description_uz: str
    image: Optional[str] = None
    features_en: List[str] = []
    features_ru: List[str] = []
    features_uz: List[str] = []
    specs: List[Dict[str, str]] = []  # [{"label": "...", "value": "..."}]
    is_active: bool = True
    order_index: int = 0


class ServiceUpdate(BaseModel):
    title_en: Optional[str] = None
    title_ru: Optional[str] = None
    title_uz: Optional[str] = None
    tagline_en: Optional[str] = None
    tagline_ru: Optional[str] = None
    tagline_uz: Optional[str] = None
    description_en: Optional[str] = None
    description_ru: Optional[str] = None
    description_uz: Optional[str] = None
    image: Optional[str] = None
    features_en: Optional[List[str]] = None
    features_ru: Optional[List[str]] = None
    features_uz: Optional[List[str]] = None
    specs: Optional[List[Dict[str, str]]] = None
    is_active: Optional[bool] = None
    order_index: Optional[int] = None


class ServicePublicResponse(BaseModel):
    id: UUID
    title: Dict[str, str]
    tagline: Dict[str, str]
    description: Dict[str, str]
    image: Optional[str]
    features: Dict[str, List[str]]
    specs: List[Dict[str, str]]
    is_active: bool
    order_index: int


class ServiceAdminResponse(ServiceCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
