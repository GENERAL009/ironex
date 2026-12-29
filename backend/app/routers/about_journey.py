from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.about_journey import (
    AboutJourneyCreate, AboutJourneyUpdate,
    AboutJourneyAdminResponse, AboutJourneyPublicResponse,
)
from app.crud.about_journey import about_journey as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/about_journey", tags=["about journey"])


@router.get("", response_model=List[AboutJourneyPublicResponse])
def list_journeys(db: Session = Depends(get_db)):
    journeys = crud.get_all(db)
    return [crud.to_public(p) for p in journeys]


@router.get("/admin", response_model=List[AboutJourneyAdminResponse])
def list_journeys_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db)


@router.get("/{journey_id}", response_model=AboutJourneyPublicResponse)
def get_journey(journey_id: UUID, db: Session = Depends(get_db)):
    p = crud.get(db, journey_id)
    if not p:
        raise HTTPException(status_code=404, detail="About journey not found")
    return crud.to_public(p)


@router.post("", response_model=AboutJourneyAdminResponse, status_code=201)
def create_journey(
    data: AboutJourneyCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{journey_id}", response_model=AboutJourneyAdminResponse)
def update_journey(
    journey_id: UUID,
    data: AboutJourneyUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    p = crud.get(db, journey_id)
    if not p:
        raise HTTPException(status_code=404, detail="About journey not found")
    return crud.update(db, db_obj=p, obj_in=data)


@router.delete("/{journey_id}", status_code=204)
def delete_journey(
    journey_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, journey_id):
        raise HTTPException(status_code=404, detail="About journey not found")
    crud.remove(db, id=journey_id)
