from pydantic import BaseModel, EmailStr
from typing import Optional
from uuid import UUID
from datetime import datetime


class ApplicationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    position: str
    message: str


class ApplicationResponse(ApplicationCreate):
    id: UUID
    is_read: bool
    created_at: datetime

    model_config = {"from_attributes": True}
