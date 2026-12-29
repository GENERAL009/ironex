from typing import List
from sqlalchemy.orm import Session
from app.models.gallery import GalleryImage
from app.schemas.gallery import GalleryImageCreate, GalleryImageUpdate
from app.crud.base import CRUDBase

class CRUDGallery(CRUDBase[GalleryImage, GalleryImageCreate, GalleryImageUpdate]):
    def get_all(self, db: Session, active_only: bool = True) -> List[GalleryImage]:
        return self.get_multi(db, active_only=active_only)

gallery = CRUDGallery(GalleryImage)
