from typing import Dict, Any, Optional
from sqlalchemy.orm import Session
from app.models.site_setting import SiteSetting
from app.crud.base import CRUDBase
from pydantic import BaseModel

class SiteSettingCreate(BaseModel):
    key: str
    value: Any

class SiteSettingUpdate(BaseModel):
    value: Any

class CRUDSiteSetting(CRUDBase[SiteSetting, SiteSettingCreate, SiteSettingUpdate]):
    def get_all_as_dict(self, db: Session) -> Dict[str, Any]:
        rows = db.query(SiteSetting).all()
        return {r.key: r.value for r in rows}

    def get_by_key(self, db: Session, key: str) -> Optional[Any]:
        row = db.query(SiteSetting).filter(SiteSetting.key == key).first()
        return row.value if row else None

    def upsert(self, db: Session, key: str, value: Any) -> SiteSetting:
        row = db.query(SiteSetting).filter(SiteSetting.key == key).first()
        if row:
            row.value = value
        else:
            row = SiteSetting(key=key, value=value)
            db.add(row)
        db.commit()
        db.refresh(row)
        return row

site_setting = CRUDSiteSetting(SiteSetting)
