from typing import List
from sqlalchemy.orm import Session
from app.models.about_mission import AboutMission
from app.schemas.about_mission import AboutMissionCreate, AboutMissionUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDAboutMission(CRUDBase[AboutMission, AboutMissionCreate, AboutMissionUpdate]):
    def get_all(self, db: Session) -> List[AboutMission]:
        return self.get_multi(db)

    def to_public(self, p: AboutMission) -> dict:
        return to_dict_multilingual(
            p,
            fields=["title", "text"],
            other_fields=["id", "icon", "created_at"]
        )

about_mission = CRUDAboutMission(AboutMission)
