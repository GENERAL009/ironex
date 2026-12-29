from typing import List
from sqlalchemy.orm import Session
from app.models.product_category import ProductCategory
from app.schemas.product_category import ProductCategoryCreate, ProductCategoryUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual


class CRUDProductCategory(CRUDBase[ProductCategory, ProductCategoryCreate, ProductCategoryUpdate]):
    def get_all(self, db: Session, active_only: bool = True) -> List[ProductCategory]:
        return self.get_multi(db, active_only=active_only)

    def get_by_slug(self, db: Session, slug: str) -> ProductCategory | None:
        return db.query(ProductCategory).filter(ProductCategory.slug == slug).first()

    def to_public(self, c: ProductCategory) -> dict:
        return to_dict_multilingual(
            c,
            fields=["name"],
            other_fields=["id", "slug", "order_index", "is_active"],
        )


product_category = CRUDProductCategory(ProductCategory)
