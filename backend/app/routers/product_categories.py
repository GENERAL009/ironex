import re
from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.product_category import (
    ProductCategoryCreate,
    ProductCategoryUpdate,
    ProductCategoryAdminResponse,
    ProductCategoryPublicResponse,
)
from app.crud.product_category import product_category as crud
from app.core.deps import get_current_admin
from app.models.admin_user import AdminUser
from app.models.product_category import ProductCategory

router = APIRouter(prefix="/api/product_categories", tags=["product categories"])


def _make_slug(name: str) -> str:
    slug = name.lower().strip()
    slug = re.sub(r'[^a-z0-9\s-]', '', slug)
    slug = re.sub(r'\s+', '-', slug)
    slug = re.sub(r'-+', '-', slug).strip('-')
    return slug or 'category'


def _unique_slug(db: Session, base: str, exclude_id=None) -> str:
    slug = base
    counter = 1
    while True:
        q = db.query(ProductCategory).filter(ProductCategory.slug == slug)
        if exclude_id:
            q = q.filter(ProductCategory.id != exclude_id)
        if not q.first():
            return slug
        slug = f"{base}-{counter}"
        counter += 1


def _next_order(db: Session) -> int:
    from sqlalchemy import func
    result = db.query(func.max(ProductCategory.order_index)).scalar()
    return (result or 0) + 1


@router.get("", response_model=List[ProductCategoryPublicResponse])
def list_categories(db: Session = Depends(get_db)):
    categories = crud.get_all(db, active_only=True)
    return [crud.to_public(c) for c in categories]


@router.get("/admin", response_model=List[ProductCategoryAdminResponse])
def list_categories_admin(
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    return crud.get_all(db, active_only=False)


@router.get("/{category_id}", response_model=ProductCategoryPublicResponse)
def get_category(category_id: UUID, db: Session = Depends(get_db)):
    c = crud.get(db, category_id)
    if not c:
        raise HTTPException(status_code=404, detail="Category not found")
    return crud.to_public(c)


@router.post("", response_model=ProductCategoryAdminResponse, status_code=201)
def create_category(
    data: ProductCategoryCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    base_slug = _make_slug(data.name_en)
    slug = _unique_slug(db, base_slug)
    order_index = _next_order(db)
    cat = ProductCategory(
        slug=slug,
        name_en=data.name_en,
        name_ru=data.name_ru,
        name_uz=data.name_uz,
        order_index=order_index,
        is_active=True,
    )
    db.add(cat)
    db.commit()
    db.refresh(cat)
    return cat


@router.put("/{category_id}", response_model=ProductCategoryAdminResponse)
def update_category(
    category_id: UUID,
    data: ProductCategoryUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    c = crud.get(db, category_id)
    if not c:
        raise HTTPException(status_code=404, detail="Category not found")
    if data.name_en is not None:
        c.name_en = data.name_en
    if data.name_ru is not None:
        c.name_ru = data.name_ru
    if data.name_uz is not None:
        c.name_uz = data.name_uz
    db.commit()
    db.refresh(c)
    return c


@router.delete("/{category_id}", status_code=204)
def delete_category(
    category_id: UUID,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
):
    if not crud.get(db, category_id):
        raise HTTPException(status_code=404, detail="Category not found")
    crud.remove(db, id=category_id)
