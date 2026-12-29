from typing import List, Optional
from uuid import UUID
from sqlalchemy.orm import Session
from app.models.service import Service
from app.schemas.service import ServiceCreate, ServiceUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDService(CRUDBase[Service, ServiceCreate, ServiceUpdate]):
    def get_all(self, db: Session, active_only: bool = True) -> List[Service]:
        return self.get_multi(db, active_only=active_only)

    def to_public(self, s: Service) -> dict:
        return to_dict_multilingual(
            s, 
            fields=["title", "tagline", "description", "features"],
            other_fields=["id", "image", "specs", "is_active", "order_index"]
        )

service = CRUDService(Service)
