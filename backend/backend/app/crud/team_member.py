from typing import List, Optional
from uuid import UUID
from sqlalchemy.orm import Session
from app.models.team_member import TeamMember
from app.schemas.team_member import TeamMemberCreate, TeamMemberUpdate
from app.crud.base import CRUDBase
from app.core.translations import to_dict_multilingual

class CRUDTeamMember(CRUDBase[TeamMember, TeamMemberCreate, TeamMemberUpdate]):
    def get_all(self, db: Session, active_only: bool = True) -> List[TeamMember]:
        return self.get_multi(db, active_only=active_only)

    def to_public(self, m: TeamMember) -> dict:
        return to_dict_multilingual(
            m, 
            fields=["name", "position", "bio"],
            other_fields=["id", "image", "email", "linkedin", "achievements", "is_active", "order_index"]
        )

team_member = CRUDTeamMember(TeamMember)
