from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.stat import StatCreate, StatUpdate, StatAdminResponse, StatPublicResponse
from app.crud.stat import stat as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/stats", tags=["Team stats"])


@router.get("", response_model=List[StatPublicResponse])
def list_stats(db: Session = Depends(get_db)):
    stats = crud.get_all(db)
    return [crud.to_public(p) for p in stats]


@router.get("/admin", response_model=List[StatAdminResponse])
def list_stats_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.get("/{stat_id}", response_model=StatPublicResponse)
def get_stat(stat_id: UUID, db: Session = Depends(get_db)):
    p = crud.get(db, stat_id)
    if not p:
        raise HTTPException(status_code=404, detail="Stat not found")
    return crud.to_public(p)


@router.post("", response_model=StatAdminResponse, status_code=201)
def create_stat(
    data: StatCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{stat_id}", response_model=StatAdminResponse)
def update_stat(
    stat_id: UUID,
    data: StatUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    p = crud.get(db, stat_id)
    if not p:
        raise HTTPException(status_code=404, detail="Stat not found")
    return crud.update(db, db_obj=p, obj_in=data)


@router.delete("/{stat_id}", status_code=204)
def delete_stat(
    stat_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, stat_id):
        raise HTTPException(status_code=404, detail="Stat not found")
    crud.remove(db, id=stat_id)
