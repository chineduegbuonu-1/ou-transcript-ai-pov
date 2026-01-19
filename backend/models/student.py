"""Student data models."""

from typing import Optional
from datetime import datetime
from pydantic import BaseModel, EmailStr, Field


class StudentBase(BaseModel):
    """Base student model with common fields."""
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    middle_name: Optional[str] = Field(None, max_length=100)
    date_of_birth: str = Field(..., description="Date of birth in YYYY-MM-DD format")
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, max_length=20)
    address: Optional[str] = None
    city: Optional[str] = Field(None, max_length=100)
    state: Optional[str] = Field(None, max_length=2)
    zip_code: Optional[str] = Field(None, max_length=10)
    country: Optional[str] = Field(None, max_length=100)


class StudentCreate(StudentBase):
    """Model for creating a new student."""
    # Optional student ID from external system
    external_id: Optional[str] = Field(None, max_length=50)


class StudentUpdate(BaseModel):
    """Model for updating student information."""
    first_name: Optional[str] = Field(None, min_length=1, max_length=100)
    last_name: Optional[str] = Field(None, min_length=1, max_length=100)
    middle_name: Optional[str] = Field(None, max_length=100)
    date_of_birth: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, max_length=20)
    address: Optional[str] = None
    city: Optional[str] = Field(None, max_length=100)
    state: Optional[str] = Field(None, max_length=2)
    zip_code: Optional[str] = Field(None, max_length=10)
    country: Optional[str] = Field(None, max_length=100)


class Student(StudentBase):
    """Full student model including database fields."""
    id: str
    external_id: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    transcript_count: int = 0
    total_credits: float = 0.0
    cumulative_gpa: Optional[float] = None

    class Config:
        from_attributes = True
