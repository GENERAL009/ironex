from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.service import ServiceCreate, ServiceUpdate, ServiceAdminResponse
from app.crud.service import service as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/services", tags=["services"])


@router.get("", response_model=List[dict])
def list_services(db: Session = Depends(get_db)):
    services = crud.get_all(db)
    return [crud.to_public(s) for s in services]


@router.get("/admin", response_model=List[ServiceAdminResponse])
def list_services_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db, active_only=False)


@router.get("/{service_id}", response_model=dict)
def get_service(service_id: UUID, db: Session = Depends(get_db)):
    s = crud.get(db, service_id)
    if not s:
        raise HTTPException(status_code=404, detail="Service not found")
    return crud.to_public(s)


@router.post("", response_model=ServiceAdminResponse, status_code=201)
def create_service(
    data: ServiceCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{service_id}", response_model=ServiceAdminResponse)
def update_service(
    service_id: UUID,
    data: ServiceUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    s = crud.get(db, service_id)
    if not s:
        raise HTTPException(status_code=404, detail="Service not found")
    return crud.update(db, db_obj=s, obj_in=data)


@router.delete("/{service_id}", status_code=204)
def delete_service(
    service_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, service_id):
        raise HTTPException(status_code=404, detail="Service not found")
    crud.remove(db, id=service_id)
