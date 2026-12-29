from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.testimonial import TestimonialCreate, TestimonialUpdate, TestimonialResponse
from app.crud.testimonial import testimonial as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/testimonials", tags=["testimonials"])


@router.get("", response_model=List[TestimonialResponse])
def list_testimonials(db: Session = Depends(get_db)):
    return crud.get_all(db)


@router.get("/admin", response_model=List[TestimonialResponse])
def list_testimonials_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db, active_only=False)


@router.get("/{testimonial_id}", response_model=TestimonialResponse)
def get_testimonial(testimonial_id: UUID, db: Session = Depends(get_db)):
    t = crud.get(db, testimonial_id)
    if not t:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return t


@router.post("", response_model=TestimonialResponse, status_code=201)
def create_testimonial(
    data: TestimonialCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{testimonial_id}", response_model=TestimonialResponse)
def update_testimonial(
    testimonial_id: UUID,
    data: TestimonialUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    t = crud.get(db, testimonial_id)
    if not t:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return crud.update(db, db_obj=t, obj_in=data)


@router.delete("/{testimonial_id}", status_code=204)
def delete_testimonial(
    testimonial_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, testimonial_id):
        raise HTTPException(status_code=404, detail="Testimonial not found")
    crud.remove(db, id=testimonial_id)
