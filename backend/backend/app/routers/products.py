from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.product import ProductCreate, ProductUpdate, ProductAdminResponse
from app.crud.product import product as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("", response_model=List[dict])
def list_products(db: Session = Depends(get_db)):
    products = crud.get_all(db)
    return [crud.to_public(p) for p in products]


@router.get("/admin", response_model=List[ProductAdminResponse])
def list_products_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db, active_only=False)


@router.get("/{product_id}", response_model=dict)
def get_product(product_id: UUID, db: Session = Depends(get_db)):
    p = crud.get(db, product_id)
    if not p:
        raise HTTPException(status_code=404, detail="Product not found")
    return crud.to_public(p)


@router.post("", response_model=ProductAdminResponse, status_code=201)
def create_product(
    data: ProductCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.create(db, obj_in=data)


@router.put("/{product_id}", response_model=ProductAdminResponse)
def update_product(
    product_id: UUID,
    data: ProductUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    p = crud.get(db, product_id)
    if not p:
        raise HTTPException(status_code=404, detail="Product not found")
    return crud.update(db, db_obj=p, obj_in=data)


@router.delete("/{product_id}", status_code=204)
def delete_product(
    product_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, product_id):
        raise HTTPException(status_code=404, detail="Product not found")
    crud.remove(db, id=product_id)
