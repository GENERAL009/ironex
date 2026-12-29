from typing import List
from sqlalchemy.orm import Session
from app.models.testimonial import Testimonial
from app.schemas.testimonial import TestimonialCreate, TestimonialUpdate
from app.crud.base import CRUDBase

class CRUDTestimonial(CRUDBase[Testimonial, TestimonialCreate, TestimonialUpdate]):
    def get_all(self, db: Session, active_only: bool = True) -> List[Testimonial]:
        return self.get_multi(db, active_only=active_only)

testimonial = CRUDTestimonial(Testimonial)
