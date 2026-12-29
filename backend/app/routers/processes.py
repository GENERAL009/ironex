from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.process import ProcessCreate, ProcessUpdate, ProcessAdminResponse, ProcessPublicResponse
from app.crud.process import process as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/processes", tags=["Service processes"])


@router.get("", response_model=List[ProcessPublicResponse])
def list_processes(db: Session = Depends(get_db)):
    processes = crud.get_all(db)
    return [crud.to_public(p) for p in processes]


@router.get("/admin", response_model=List[ProcessAdminResponse])
def list_processes_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.get("/{process_id}", response_model=ProcessPublicResponse)
def get_process(process_id: UUID, db: Session = Depends(get_db)):
    p = crud.get(db, process_id)
    if not p:
        raise HTTPException(status_code=404, detail="Process not found")
    return crud.to_public(p)


@router.post("", response_model=ProcessAdminResponse, status_code=201)
def create_process(
    data: ProcessCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{process_id}", response_model=ProcessAdminResponse)
def update_process(
    process_id: UUID,
    data: ProcessUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    p = crud.get(db, process_id)
    if not p:
        raise HTTPException(status_code=404, detail="Process not found")
    return crud.update(db, db_obj=p, obj_in=data)


@router.delete("/{process_id}", status_code=204)
def delete_process(
    process_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, process_id):
        raise HTTPException(status_code=404, detail="Process not found")
    crud.remove(db, id=process_id)
