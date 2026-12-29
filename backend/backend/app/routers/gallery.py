from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.gallery import GalleryImageCreate, GalleryImageUpdate, GalleryImageResponse
from app.crud.gallery import gallery as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/gallery", tags=["gallery"])


@router.get("", response_model=List[GalleryImageResponse])
def list_images(db: Session = Depends(get_db)):
    return crud.get_all(db)


@router.get("/admin", response_model=List[GalleryImageResponse])
def list_images_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db, active_only=False)


@router.get("/{image_id}", response_model=GalleryImageResponse)
def get_image(image_id: UUID, db: Session = Depends(get_db)):
    img = crud.get(db, image_id)
    if not img:
        raise HTTPException(status_code=404, detail="Image not found")
    return img


@router.post("", response_model=GalleryImageResponse, status_code=201)
def create_image(
    data: GalleryImageCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{image_id}", response_model=GalleryImageResponse)
def update_image(
    image_id: UUID,
    data: GalleryImageUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    img = crud.get(db, image_id)
    if not img:
        raise HTTPException(status_code=404, detail="Image not found")
    return crud.update(db, db_obj=img, obj_in=data)


@router.delete("/{image_id}", status_code=204)
def delete_image(
    image_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, image_id):
        raise HTTPException(status_code=404, detail="Image not found")
    crud.remove(db, id=image_id)
