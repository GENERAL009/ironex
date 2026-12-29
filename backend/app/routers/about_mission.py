from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.about_mission import (
    AboutMissionCreate, AboutMissionUpdate,
    AboutMissionAdminResponse, AboutMissionPublicResponse,
)
from app.crud.about_mission import about_mission as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/about_mission", tags=["about mission"])


@router.get("", response_model=List[AboutMissionPublicResponse])
def list_missions(db: Session = Depends(get_db)):
    missions = crud.get_all(db)
    return [crud.to_public(p) for p in missions]


@router.get("/admin", response_model=List[AboutMissionAdminResponse])
def list_missions_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.get("/{mission_id}", response_model=AboutMissionPublicResponse)
def get_mission(mission_id: UUID, db: Session = Depends(get_db)):
    p = crud.get(db, mission_id)
    if not p:
        raise HTTPException(status_code=404, detail="About mission not found")
    return crud.to_public(p)


@router.post("", response_model=AboutMissionAdminResponse, status_code=201)
def create_mission(
    data: AboutMissionCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{mission_id}", response_model=AboutMissionAdminResponse)
def update_mission(
    mission_id: UUID,
    data: AboutMissionUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    p = crud.get(db, mission_id)
    if not p:
        raise HTTPException(status_code=404, detail="About mission not found")
    return crud.update(db, db_obj=p, obj_in=data)


@router.delete("/{mission_id}", status_code=204)
def delete_mission(
    mission_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, mission_id):
        raise HTTPException(status_code=404, detail="About mission not found")
    crud.remove(db, id=mission_id)
