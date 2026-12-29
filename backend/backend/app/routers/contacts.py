from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.contact import ContactCreate, ContactResponse
from app.crud.contact import contact as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/contacts", tags=["contacts"])


@router.post("", response_model=ContactResponse, status_code=201)
def submit_contact(data: ContactCreate, db: Session = Depends(get_db)):
    return crud.create(db, obj_in=data)


@router.get("", response_model=List[ContactResponse])
def list_contacts(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.patch("/{contact_id}/read", response_model=ContactResponse)
def mark_read(
    contact_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    c = crud.mark_read(db, contact_id)
    if not c:
        raise HTTPException(status_code=404, detail="Contact not found")
    return c


@router.delete("/{contact_id}", status_code=204)
def delete_contact(
    contact_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, contact_id):
        raise HTTPException(status_code=404, detail="Contact not found")
    crud.remove(db, id=contact_id)
