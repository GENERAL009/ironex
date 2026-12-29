import uuid
from sqlalchemy import Column, String, Boolean, Integer, JSON, Text, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name_en = Column(String(255), nullable=False)
    name_ru = Column(String(255), nullable=False)
    name_uz = Column(String(255), nullable=False)
    description_en = Column(Text, nullable=False)
    description_ru = Column(Text, nullable=False)
    description_uz = Column(Text, nullable=False)
    category = Column(String(100), nullable=False)
    price = Column(String(100), nullable=False)
    image = Column(String(1000))
    specs = Column(JSON, default=list)
    featured = Column(Boolean, default=False)
    is_active = Column(Boolean, default=True)
    order_index = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
