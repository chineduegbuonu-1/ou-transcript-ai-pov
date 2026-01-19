"""Course data models."""

from typing import Optional
from datetime import datetime
from pydantic import BaseModel, Field


class CourseBase(BaseModel):
    """Base course model with common fields."""
    name: str = Field(..., min_length=1, max_length=200)
    code: str = Field(..., min_length=1, max_length=50)
    credits: float = Field(..., gt=0.0)
    category: str = Field(..., description="English, Mathematics, Science, etc.")
    description: Optional[str] = Field(None, max_length=1000)

    # Optional fields
    level: Optional[str] = Field(None, description="AP, IB, Honors, Regular, etc.")
    subject_area: Optional[str] = Field(None, description="Math, Science, English, Humanities, etc.")


class CourseCreate(CourseBase):
    """Model for creating a new course."""
    institution_id: Optional[str] = Field(None, description="Reference to institution if institution-specific")


class CourseUpdate(BaseModel):
    """Model for updating course information."""
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    code: Optional[str] = Field(None, min_length=1, max_length=50)
    credits: Optional[float] = Field(None, gt=0.0)
    category: Optional[str] = None
    description: Optional[str] = Field(None, max_length=1000)
    level: Optional[str] = None
    subject_area: Optional[str] = None


class Course(CourseBase):
    """Full course model including database fields."""
    id: str
    institution_id: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ExtractedCourse(BaseModel):
    """Course extracted from transcript."""
    id: Optional[str] = None
    course_name: str
    course_code: Optional[str] = None
    credits: float
    grade: str
    gpa_points: Optional[float] = None
    term: Optional[str] = Field(None, description="e.g., Fall 2023")
    year: Optional[str] = None
    level: Optional[str] = Field(None, description="AP, IB, Honors, Regular")
    category: Optional[str] = Field(None, description="Math, Science, etc.")

    # Matching to course catalog
    matched_course_id: Optional[str] = None
    match_confidence: Optional[float] = Field(None, ge=0.0, le=1.0)

    class Config:
        from_attributes = True


class TransferCourseMapping(BaseModel):
    """Mapping between external course and OU course."""
    id: Optional[str] = None
    source_institution_id: str
    source_course_code: str
    source_course_name: str
    source_credits: float

    ou_course_code: Optional[str] = None
    ou_course_name: Optional[str] = None
    transfer_credits: float

    equivalency_type: str = Field(..., description="Direct, General Education, Elective, No Credit")
    confidence: Optional[float] = Field(None, ge=0.0, le=1.0)

    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    # Human verification
    verified: bool = False
    verified_by: Optional[str] = None
    verified_at: Optional[datetime] = None

    class Config:
        from_attributes = True
