import uuid
from sqlalchemy import Column, String, Boolean, Integer, Text, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.database import Base


class Testimonial(Base):
    __tablename__ = "testimonials"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False)
    company = Column(String(255), nullable=False)
    role_en = Column(String(255), nullable=True)
    role_ru = Column(String(255), nullable=True)
    role_uz = Column(String(255), nullable=True)
    rating = Column(Integer, default=5)
    text_en = Column(Text, nullable=True)
    text_ru = Column(Text, nullable=True)
    text_uz = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True)
    order_index = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
