from pydantic import BaseModel
from typing import List, Optional, Dict
from uuid import UUID
from datetime import datetime


class JobCreate(BaseModel):
    title_en: str
    title_ru: str
    title_uz: str
    department_en: str
    department_ru: str
    department_uz: str
    location: str = "Tashkent, Uzbekistan"
    type: str = "Full-time"
    description_en: str
    description_ru: str
    description_uz: str
    requirements_en: List[str] = []
    requirements_ru: List[str] = []
    requirements_uz: List[str] = []
    is_active: bool = True
    order_index: int = 0


class JobUpdate(BaseModel):
    title_en: Optional[str] = None
    title_ru: Optional[str] = None
    title_uz: Optional[str] = None
    department_en: Optional[str] = None
    department_ru: Optional[str] = None
    department_uz: Optional[str] = None
    location: Optional[str] = None
    type: Optional[str] = None
    description_en: Optional[str] = None
    description_ru: Optional[str] = None
    description_uz: Optional[str] = None
    requirements_en: Optional[List[str]] = None
    requirements_ru: Optional[List[str]] = None
    requirements_uz: Optional[List[str]] = None
    is_active: Optional[bool] = None
    order_index: Optional[int] = None


class JobPublicResponse(BaseModel):
    id: UUID
    title: Dict[str, str]
    department: Dict[str, str]
    location: str
    type: str
    description: Dict[str, str]
    requirements: Dict[str, List[str]]
    is_active: bool
    order_index: int


class JobAdminResponse(JobCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
