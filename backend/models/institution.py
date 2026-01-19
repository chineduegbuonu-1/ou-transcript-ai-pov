"""Institution data models."""

from typing import Optional
from datetime import datetime
from pydantic import BaseModel, EmailStr, HttpUrl, Field


class InstitutionBase(BaseModel):
    """Base institution model with common fields."""
    name: str = Field(..., min_length=1, max_length=200)
    institution_type: str = Field(..., description="high_school, community_college, university, etc.")
    address: Optional[str] = None
    city: Optional[str] = Field(None, max_length=100)
    state: Optional[str] = Field(None, max_length=2)
    zip_code: Optional[str] = Field(None, max_length=10)
    country: str = Field(default="USA", max_length=100)
    phone: Optional[str] = Field(None, max_length=20)
    email: Optional[EmailStr] = None
    website: Optional[HttpUrl] = None

    # Identifiers
    ceeb_code: Optional[str] = Field(None, max_length=10, description="College Entrance Examination Board code")
    ipeds_id: Optional[str] = Field(None, max_length=10, description="Integrated Postsecondary Education Data System ID")

    # Configuration
    default_gpa_scale: float = Field(default=4.0, ge=0.0, le=10.0)
    uses_weighted_gpa: bool = False
    uses_plus_minus: bool = False


class InstitutionCreate(InstitutionBase):
    """Model for creating a new institution."""
    pass


class InstitutionUpdate(BaseModel):
    """Model for updating institution information."""
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    institution_type: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = Field(None, max_length=100)
    state: Optional[str] = Field(None, max_length=2)
    zip_code: Optional[str] = Field(None, max_length=10)
    country: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, max_length=20)
    email: Optional[EmailStr] = None
    website: Optional[HttpUrl] = None
    ceeb_code: Optional[str] = Field(None, max_length=10)
    ipeds_id: Optional[str] = Field(None, max_length=10)
    default_gpa_scale: Optional[float] = Field(None, ge=0.0, le=10.0)
    uses_weighted_gpa: Optional[bool] = None
    uses_plus_minus: Optional[bool] = None


class Institution(InstitutionBase):
    """Full institution model including database fields."""
    id: str
    created_at: datetime
    updated_at: datetime
    student_count: int = 0
    transcript_count: int = 0

    class Config:
        from_attributes = True
