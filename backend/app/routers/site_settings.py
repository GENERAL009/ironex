from typing import Any, List
from fastapi import APIRouter, Depends, Body, HTTPException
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


@router.put("/about_footer")
def update_about_footer(
    body: List[Any] = Body(...),
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    current = crud.get_by_key(db, "about_footer") or []
    if len(body) != len(current):
        raise HTTPException(status_code=400, detail="Elementlar sonini o'zgartirish mumkin emas")
    row = crud.upsert(db, "about_footer", body)
    return {"key": row.key, "value": row.value}


@router.put("/{key}")
def update_setting(
    key: str,
    body: Any = Body(...),
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    row = crud.upsert(db, key, body)
    return {"key": row.key, "value": row.value}
