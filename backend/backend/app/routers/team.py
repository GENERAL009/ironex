from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.team_member import TeamMemberCreate, TeamMemberUpdate, TeamMemberAdminResponse
from app.crud.team_member import team_member as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/team", tags=["team"])


@router.get("", response_model=List[dict])
def list_members(db: Session = Depends(get_db)):
    members = crud.get_all(db)
    return [crud.to_public(m) for m in members]


@router.get("/admin", response_model=List[TeamMemberAdminResponse])
def list_members_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db, active_only=False)


@router.get("/{member_id}", response_model=dict)
def get_member(member_id: UUID, db: Session = Depends(get_db)):
    m = crud.get(db, member_id)
    if not m:
        raise HTTPException(status_code=404, detail="Team member not found")
    return crud.to_public(m)


@router.post("", response_model=TeamMemberAdminResponse, status_code=201)
def create_member(
    data: TeamMemberCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{member_id}", response_model=TeamMemberAdminResponse)
def update_member(
    member_id: UUID,
    data: TeamMemberUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    m = crud.get(db, member_id)
    if not m:
        raise HTTPException(status_code=404, detail="Team member not found")
    return crud.update(db, db_obj=m, obj_in=data)


@router.delete("/{member_id}", status_code=204)
def delete_member(
    member_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, member_id):
        raise HTTPException(status_code=404, detail="Team member not found")
    crud.remove(db, id=member_id)
