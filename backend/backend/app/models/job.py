import uuid
from sqlalchemy import Column, String, Boolean, Integer, JSON, Text, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.database import Base


class Job(Base):
    __tablename__ = "jobs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title_en = Column(String(255), nullable=False)
    title_ru = Column(String(255), nullable=False)
    title_uz = Column(String(255), nullable=False)
    department_en = Column(String(255), nullable=False)
    department_ru = Column(String(255), nullable=False)
    department_uz = Column(String(255), nullable=False)
    location = Column(String(255), nullable=False, default="Tashkent, Uzbekistan")
    type = Column(String(100), nullable=False, default="Full-time")
    description_en = Column(Text, nullable=False)
    description_ru = Column(Text, nullable=False)
    description_uz = Column(Text, nullable=False)
    requirements_en = Column(JSON, default=list)
    requirements_ru = Column(JSON, default=list)
    requirements_uz = Column(JSON, default=list)
    is_active = Column(Boolean, default=True)
    order_index = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
