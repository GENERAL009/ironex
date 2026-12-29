from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.application import ApplicationCreate, ApplicationResponse
from app.crud.application import application as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/applications", tags=["applications"])


@router.post("", response_model=ApplicationResponse, status_code=201)
def submit_application(data: ApplicationCreate, db: Session = Depends(get_db)):
    return crud.create(db, obj_in=data)


@router.get("", response_model=List[ApplicationResponse])
def list_applications(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.patch("/{app_id}/read", response_model=ApplicationResponse)
def mark_read(
    app_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    a = crud.mark_read(db, app_id)
    if not a:
        raise HTTPException(status_code=404, detail="Application not found")
    return a


@router.delete("/{app_id}", status_code=204)
def delete_application(
    app_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, app_id):
        raise HTTPException(status_code=404, detail="Application not found")
    crud.remove(db, id=app_id)
