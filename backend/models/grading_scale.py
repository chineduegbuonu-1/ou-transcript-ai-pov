"""Grading scale data models."""

from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, Field


class GradingScaleMapping(BaseModel):
    """Individual grade to GPA point mapping."""
    letter_grade: str = Field(..., min_length=1, max_length=5)
    min_percentage: Optional[float] = Field(None, ge=0.0, le=100.0)
    max_percentage: Optional[float] = Field(None, ge=0.0, le=100.0)
    gpa_points: float = Field(..., ge=0.0)
    gpa_points_weighted: Optional[float] = Field(None, ge=0.0, description="For weighted GPA calculation")


class GradingScaleBase(BaseModel):
    """Base grading scale model."""
    institution_id: str = Field(..., description="Reference to institution")
    scale_name: str = Field(..., min_length=1, max_length=100, description="e.g., 4.0 Scale, 5.0 Weighted Scale")
    scale_type: str = Field(..., description="unweighted, weighted")
    max_gpa: float = Field(..., gt=0.0, description="Maximum GPA (e.g., 4.0, 5.0, 6.0)")

    is_default: bool = Field(default=False, description="Whether this is the default scale for the institution")
    uses_plus_minus: bool = Field(default=False, description="Whether the scale uses +/- grades")

    mappings: List[GradingScaleMapping] = Field(..., min_length=1)


class GradingScaleCreate(GradingScaleBase):
    """Model for creating a new grading scale."""
    pass


class GradingScaleUpdate(BaseModel):
    """Model for updating grading scale."""
    scale_name: Optional[str] = Field(None, min_length=1, max_length=100)
    scale_type: Optional[str] = None
    max_gpa: Optional[float] = Field(None, gt=0.0)
    is_default: Optional[bool] = None
    uses_plus_minus: Optional[bool] = None
    mappings: Optional[List[GradingScaleMapping]] = None


class GradingScale(GradingScaleBase):
    """Full grading scale model including database fields."""
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
