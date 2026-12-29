from typing import List
from sqlalchemy.orm import Session
from app.models.home_offer import HomeOffer
from app.schemas.home_offer import HomeOfferCreate, HomeOfferUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDHomeOffer(CRUDBase[HomeOffer, HomeOfferCreate, HomeOfferUpdate]):
    def get_all(self, db: Session) -> List[HomeOffer]:
        return self.get_multi(db)

    def to_public(self, p: HomeOffer) -> dict:
        return to_dict_multilingual(
            p,
            fields=["title", "description"],
            other_fields=["id", "image", "created_at"]
        )

home_offer = CRUDHomeOffer(HomeOffer)
