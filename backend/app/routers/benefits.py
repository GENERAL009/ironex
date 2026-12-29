from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.benefit import BenefitCreate, BenefitUpdate, BenefitAdminResponse, BenefitPublicResponse
from app.crud.benefit import benefit as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/benefits", tags=["Careers benefits"])


@router.get("", response_model=List[BenefitPublicResponse])
def list_benefits(db: Session = Depends(get_db)):
    benefits = crud.get_all(db)
    return [crud.to_public(p) for p in benefits]


@router.get("/admin", response_model=List[BenefitAdminResponse])
def list_benefits_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.get("/{benefit_id}", response_model=BenefitPublicResponse)
def get_benefit(benefit_id: UUID, db: Session = Depends(get_db)):
    p = crud.get(db, benefit_id)
    if not p:
        raise HTTPException(status_code=404, detail="Benefit not found")
    return crud.to_public(p)


@router.post("", response_model=BenefitAdminResponse, status_code=201)
def create_benefit(
    data: BenefitCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{benefit_id}", response_model=BenefitAdminResponse)
def update_benefit(
    benefit_id: UUID,
    data: BenefitUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    p = crud.get(db, benefit_id)
    if not p:
        raise HTTPException(status_code=404, detail="Benefit not found")
    return crud.update(db, db_obj=p, obj_in=data)


@router.delete("/{benefit_id}", status_code=204)
def delete_benefit(
    benefit_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, benefit_id):
        raise HTTPException(status_code=404, detail="Benefit not found")
    crud.remove(db, id=benefit_id)
