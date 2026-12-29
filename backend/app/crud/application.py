from typing import List, Optional
from uuid import UUID
from sqlalchemy.orm import Session
from app.models.application import CareerApplication
from app.schemas.application import ApplicationCreate
from app.crud.base import CRUDBase
from pydantic import BaseModel

class ApplicationUpdate(BaseModel):
    is_read: Optional[bool] = None

class CRUDApplication(CRUDBase[CareerApplication, ApplicationCreate, ApplicationUpdate]):
    def get_all(self, db: Session) -> List[CareerApplication]:
        return self.get_multi(db)

    def mark_read(self, db: Session, app_id: UUID) -> Optional[CareerApplication]:
        obj = self.get(db, app_id)
        if not obj:
            return None
        obj.is_read = True
        db.commit()
        db.refresh(obj)
        return obj

application = CRUDApplication(CareerApplication)
