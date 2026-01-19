"""Academic calendar data models."""

from typing import List, Optional
from datetime import datetime, date
from pydantic import BaseModel, Field


class AcademicTerm(BaseModel):
    """Individual term/semester within an academic year."""
    term_name: str = Field(..., min_length=1, max_length=50, description="Fall, Spring, Summer, etc.")
    term_type: str = Field(..., description="semester, quarter, trimester")
    start_date: date
    end_date: date
    credits: Optional[float] = Field(None, ge=0.0, description="Credits earned in this term")


class AcademicCalendarBase(BaseModel):
    """Base academic calendar model."""
    institution_id: str = Field(..., description="Reference to institution")
    academic_year: str = Field(..., description="e.g., 2023-2024")
    calendar_system: str = Field(..., description="semester, quarter, trimester")

    start_date: date
    end_date: date

    terms: List[AcademicTerm] = Field(..., min_length=1)


class AcademicCalendarCreate(AcademicCalendarBase):
    """Model for creating a new academic calendar."""
    pass


class AcademicCalendarUpdate(BaseModel):
    """Model for updating academic calendar."""
    academic_year: Optional[str] = None
    calendar_system: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    terms: Optional[List[AcademicTerm]] = None


class AcademicCalendar(AcademicCalendarBase):
    """Full academic calendar model including database fields."""
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
