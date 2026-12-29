from typing import List
from sqlalchemy.orm import Session
from app.models.stat import Stat
from app.schemas.stat import StatCreate, StatUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDStat(CRUDBase[Stat, StatCreate, StatUpdate]):
    def get_all(self, db: Session) -> List[Stat]:
        return self.get_multi(db)

    def to_public(self, p: Stat) -> dict:
        return to_dict_multilingual(
            p,
            fields=["title", "description"],
            other_fields=["id", "value", "created_at"]
        )

stat = CRUDStat(Stat)
