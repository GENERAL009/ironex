from typing import Optional
from pydantic import BaseModel, EmailStr

class AdminUserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    is_superuser: bool = False

class AdminUserUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None
    is_active: Optional[bool] = None
