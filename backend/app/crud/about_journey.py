from typing import List
from sqlalchemy.orm import Session
from app.models.about_journey import AboutJourney
from app.schemas.about_journey import AboutJourneyCreate, AboutJourneyUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDAboutJourney(CRUDBase[AboutJourney, AboutJourneyCreate, AboutJourneyUpdate]):
    def get_all(self, db: Session) -> List[AboutJourney]:
        return self.get_multi(db)

    def to_public(self, p: AboutJourney) -> dict:
        return to_dict_multilingual(
            p,
            fields=["title", "description"],
            other_fields=["id", "year", "created_at"]
        )

about_journey = CRUDAboutJourney(AboutJourney)
