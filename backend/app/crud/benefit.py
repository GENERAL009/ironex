from typing import List
from sqlalchemy.orm import Session
from app.models.benefit import Benefit
from app.schemas.benefit import BenefitCreate, BenefitUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDBenefit(CRUDBase[Benefit, BenefitCreate, BenefitUpdate]):
    def get_all(self, db: Session) -> List[Benefit]:
        return self.get_multi(db)

    def to_public(self, p: Benefit) -> dict:
        return to_dict_multilingual(
            p,
            fields=["title", "description"],
            other_fields=["id", "icon", "created_at"]
        )

benefit = CRUDBenefit(Benefit)
