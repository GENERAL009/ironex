import uuid
from sqlalchemy import Column, String, Boolean, Integer, JSON, Text, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.database import Base


class Service(Base):
    __tablename__ = "services"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title_en = Column(String(255), nullable=False)
    title_ru = Column(String(255), nullable=False)
    title_uz = Column(String(255), nullable=False)
    tagline_en = Column(String(255))
    tagline_ru = Column(String(255))
    tagline_uz = Column(String(255))
    description_en = Column(Text, nullable=False)
    description_ru = Column(Text, nullable=False)
    description_uz = Column(Text, nullable=False)
    image = Column(String(1000))
    features_en = Column(JSON, default=list)  # ["feature1", "feature2"]
    features_ru = Column(JSON, default=list)
    features_uz = Column(JSON, default=list)
    specs = Column(JSON, default=list)  # [{"label": "Tolerance", "value": "±0.05mm"}]
    is_active = Column(Boolean, default=True)
    order_index = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
