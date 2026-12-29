from pydantic import BaseModel
from typing import List, Optional, Dict
from uuid import UUID
from datetime import datetime


class TeamMemberCreate(BaseModel):
    name_en: str
    name_ru: str
    name_uz: str
    position_en: str
    position_ru: str
    position_uz: str
    bio_en: str
    bio_ru: str
    bio_uz: str
    image: Optional[str] = None
    email: Optional[str] = None
    linkedin: Optional[str] = None
    achievements: List[str] = []
    is_active: bool = True
    order_index: int = 0


class TeamMemberUpdate(BaseModel):
    name_en: Optional[str] = None
    name_ru: Optional[str] = None
    name_uz: Optional[str] = None
    position_en: Optional[str] = None
    position_ru: Optional[str] = None
    position_uz: Optional[str] = None
    bio_en: Optional[str] = None
    bio_ru: Optional[str] = None
    bio_uz: Optional[str] = None
    image: Optional[str] = None
    email: Optional[str] = None
    linkedin: Optional[str] = None
    achievements: Optional[List[str]] = None
    is_active: Optional[bool] = None
    order_index: Optional[int] = None


class TeamMemberPublicResponse(BaseModel):
    id: UUID
    name: Dict[str, str]
    position: Dict[str, str]
    bio: Dict[str, str]
    image: Optional[str]
    email: Optional[str]
    linkedin: Optional[str]
    achievements: List[str]
    is_active: bool
    order_index: int


class TeamMemberAdminResponse(TeamMemberCreate):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
