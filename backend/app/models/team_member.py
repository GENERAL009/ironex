import uuid
from sqlalchemy import Column, String, Boolean, Integer, JSON, Text, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.database import Base


class TeamMember(Base):
    __tablename__ = "team_members"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name_en = Column(String(255), nullable=False)
    name_ru = Column(String(255), nullable=False)
    name_uz = Column(String(255), nullable=False)
    position_en = Column(String(255), nullable=False)
    position_ru = Column(String(255), nullable=False)
    position_uz = Column(String(255), nullable=False)
    bio_en = Column(Text, nullable=False)
    bio_ru = Column(Text, nullable=False)
    bio_uz = Column(Text, nullable=False)
    image = Column(String(1000))
    email = Column(String(255))
    linkedin = Column(String(500))
    achievements = Column(JSON, default=list)
    is_active = Column(Boolean, default=True)
    order_index = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
