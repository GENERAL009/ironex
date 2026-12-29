from typing import List
from sqlalchemy.orm import Session
from app.models.process import Process
from app.schemas.process import ProcessCreate, ProcessUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDProcess(CRUDBase[Process, ProcessCreate, ProcessUpdate]):
    def get_all(self, db: Session) -> List[Process]:
        return db.query(self.model).order_by(self.model.step.asc()).all()

    def to_public(self, p: Process) -> dict:
        return to_dict_multilingual(
            p,
            fields=["title", "description"],
            other_fields=["id", "step", "created_at"]
        )

process = CRUDProcess(Process)
