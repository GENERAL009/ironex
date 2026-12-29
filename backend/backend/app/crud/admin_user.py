from typing import Optional
from sqlalchemy.orm import Session
from app.models.admin_user import AdminUser
from app.core.security import hash_password, verify_password
from app.crud.base import CRUDBase
from app.schemas.admin_user import AdminUserCreate, AdminUserUpdate

class CRUDAdminUser(CRUDBase[AdminUser, AdminUserCreate, AdminUserUpdate]):
    def get_by_email(self, db: Session, email: str) -> Optional[AdminUser]:
        return db.query(AdminUser).filter(AdminUser.email == email).first()

    def authenticate(self, db: Session, email: str, password: str) -> Optional[AdminUser]:
        user = self.get_by_email(db, email)
        if not user or not verify_password(password, user.hashed_password):
            return None
        return user

    def create(self, db: Session, *, obj_in: AdminUserCreate) -> AdminUser:
        db_obj = AdminUser(
            username=obj_in.username,
            email=obj_in.email,
            hashed_password=hash_password(obj_in.password),
            is_superuser=obj_in.is_superuser,
        )
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

admin_user = CRUDAdminUser(AdminUser)
