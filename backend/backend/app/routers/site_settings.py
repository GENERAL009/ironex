from typing import Any
from fastapi import APIRouter, Depends, Body
from sqlalchemy.orm import Session
from app.database import get_db
from app.crud.site_setting import site_setting as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/settings", tags=["settings"])


@router.get("")
def get_all_settings(db: Session = Depends(get_db)):
    return crud.get_all_as_dict(db)


@router.get("/{key}")
def get_setting(key: str, db: Session = Depends(get_db)):
    value = crud.get_by_key(db, key)
    return {"key": key, "value": value}


@router.put("/{key}")
def update_setting(
    key: str,
    body: Any = Body(...),
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    row = crud.upsert(db, key, body)
    return {"key": row.key, "value": row.value}
