from typing import List
from sqlalchemy.orm import Session
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDProduct(CRUDBase[Product, ProductCreate, ProductUpdate]):
    def get_all(self, db: Session, active_only: bool = True) -> List[Product]:
        return self.get_multi(db, active_only=active_only)

    def to_public(self, p: Product) -> dict:
        return to_dict_multilingual(
            p, 
            fields=["name", "description"],
            other_fields=["id", "category", "price", "image", "specs", "featured", "is_active", "order_index"]
        )

product = CRUDProduct(Product)
