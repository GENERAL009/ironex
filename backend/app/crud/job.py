from typing import List
from sqlalchemy.orm import Session
from app.models.job import Job
from app.schemas.job import JobCreate, JobUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDJob(CRUDBase[Job, JobCreate, JobUpdate]):
    def get_all(self, db: Session, active_only: bool = True) -> List[Job]:
        return self.get_multi(db, active_only=active_only)

    def to_public(self, j: Job) -> dict:
        return to_dict_multilingual(
            j, 
            fields=["title", "department", "description", "requirements"],
            other_fields=["id", "location", "type", "is_active", "order_index"]
        )

job = CRUDJob(Job)
