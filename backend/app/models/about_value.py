import uuid
from sqlalchemy import Column, String, DateTime, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.database import Base


class AboutValue(Base):
    __tablename__ = "about_values"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    icon = Column(String(50), nullable=False)
    title_en = Column(String(255), nullable=False)
    title_ru = Column(String(255), nullable=False)
    title_uz = Column(String(255), nullable=False)
    description_en = Column(Text, nullable=False)
    description_ru = Column(Text, nullable=False)
    description_uz = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
