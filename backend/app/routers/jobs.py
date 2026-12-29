from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.job import JobCreate, JobUpdate, JobAdminResponse
from app.crud.job import job as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/jobs", tags=["jobs"])


@router.get("", response_model=List[dict])
def list_jobs(db: Session = Depends(get_db)):
    jobs = crud.get_all(db)
    return [crud.to_public(j) for j in jobs]


@router.get("/admin", response_model=List[JobAdminResponse])
def list_jobs_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db, active_only=False)


@router.get("/{job_id}", response_model=dict)
def get_job(job_id: UUID, db: Session = Depends(get_db)):
    j = crud.get(db, job_id)
    if not j:
        raise HTTPException(status_code=404, detail="Job not found")
    return crud.to_public(j)


@router.post("", response_model=JobAdminResponse, status_code=201)
def create_job(
    data: JobCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{job_id}", response_model=JobAdminResponse)
def update_job(
    job_id: UUID,
    data: JobUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    j = crud.get(db, job_id)
    if not j:
        raise HTTPException(status_code=404, detail="Job not found")
    return crud.update(db, db_obj=j, obj_in=data)


@router.delete("/{job_id}", status_code=204)
def delete_job(
    job_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, job_id):
        raise HTTPException(status_code=404, detail="Job not found")
    crud.remove(db, id=job_id)
