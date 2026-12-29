from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.about_value import AboutValueCreate, AboutValueUpdate, AboutValueAdminResponse, AboutValuePublicResponse
from app.crud.about_value import about_values as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/about_values", tags=["about values"])


@router.get("", response_model=List[AboutValuePublicResponse])
def list_values(db: Session = Depends(get_db)):
    values = crud.get_all(db)
    return [crud.to_public(p) for p in values]


@router.get("/admin", response_model=List[AboutValueAdminResponse])
def list_values_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.get("/{value_id}", response_model=AboutValuePublicResponse)
def get_value(value_id: UUID, db: Session = Depends(get_db)):
    p = crud.get(db, value_id)
    if not p:
        raise HTTPException(status_code=404, detail="About value not found")
    return crud.to_public(p)


@router.post("", response_model=AboutValueAdminResponse, status_code=201)
def create_value(
    data: AboutValueCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{value_id}", response_model=AboutValueAdminResponse)
def update_value(
    value_id: UUID,
    data: AboutValueUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    p = crud.get(db, value_id)
    if not p:
        raise HTTPException(status_code=404, detail="About value not found")
    return crud.update(db, db_obj=p, obj_in=data)


@router.delete("/{value_id}", status_code=204)
def delete_value(
    value_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, value_id):
        raise HTTPException(status_code=404, detail="About value not found")
    crud.remove(db, id=value_id)
