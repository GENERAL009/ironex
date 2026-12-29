from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.home_offer import HomeOfferCreate, HomeOfferUpdate, HomeOfferAdminResponse, HomeOfferPublicResponse
from app.crud.home_offer import home_offer as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/home_offer", tags=["home offer"])


@router.get("", response_model=List[HomeOfferPublicResponse])
def list_offers(db: Session = Depends(get_db)):
    offers = crud.get_all(db)
    return [crud.to_public(p) for p in offers]


@router.get("/admin", response_model=List[HomeOfferAdminResponse])
def list_offers_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.get("/{offer_id}", response_model=HomeOfferPublicResponse)
def get_offer(offer_id: UUID, db: Session = Depends(get_db)):
    p = crud.get(db, offer_id)
    if not p:
        raise HTTPException(status_code=404, detail="Home offer not found")
    return crud.to_public(p)


@router.post("", response_model=HomeOfferAdminResponse, status_code=201)
def create_offer(
    data: HomeOfferCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{offer_id}", response_model=HomeOfferAdminResponse)
def update_offer(
    offer_id: UUID,
    data: HomeOfferUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    p = crud.get(db, offer_id)
    if not p:
        raise HTTPException(status_code=404, detail="Home offer not found")
    return crud.update(db, db_obj=p, obj_in=data)


@router.delete("/{offer_id}", status_code=204)
def delete_offer(
    offer_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, offer_id):
        raise HTTPException(status_code=404, detail="Home offer not found")
    crud.remove(db, id=offer_id)
