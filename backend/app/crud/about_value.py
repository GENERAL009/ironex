from typing import List
from sqlalchemy.orm import Session
from app.models.about_value import AboutValue
from app.schemas.about_value import AboutValueCreate, AboutValueUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDAboutValue(CRUDBase[AboutValue, AboutValueCreate, AboutValueUpdate]):
    def get_all(self, db: Session) -> List[AboutValue]:
        return self.get_multi(db)

    def to_public(self, p: AboutValue) -> dict:
        return to_dict_multilingual(
            p,
            fields=["title", "description"],
            other_fields=["id", "icon", "created_at"]
        )

about_values = CRUDAboutValue(AboutValue)
