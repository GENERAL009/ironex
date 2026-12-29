from typing import List, Optional
from uuid import UUID
from sqlalchemy.orm import Session
from app.models.contact import ContactSubmission
from app.schemas.contact import ContactCreate
from app.crud.base import CRUDBase
from pydantic import BaseModel

class ContactUpdate(BaseModel):
    is_read: Optional[bool] = None

class CRUDContact(CRUDBase[ContactSubmission, ContactCreate, ContactUpdate]):
    def get_all(self, db: Session) -> List[ContactSubmission]:
        return self.get_multi(db)

    def mark_read(self, db: Session, contact_id: UUID) -> Optional[ContactSubmission]:
        obj = self.get(db, contact_id)
        if not obj:
            return None
        obj.is_read = True
        db.commit()
        db.refresh(obj)
        return obj

contact = CRUDContact(ContactSubmission)
