"""Transcript data models."""

from typing import Optional
from datetime import datetime
from pydantic import BaseModel, Field


class TranscriptBase(BaseModel):
    """Base transcript model with common fields."""
    student_id: str = Field(..., description="Reference to student document")
    institution_id: str = Field(..., description="Reference to institution document")

    file_name: str = Field(..., min_length=1)
    file_size: int = Field(..., gt=0)
    file_type: str = Field(..., description="application/pdf, image/png, etc.")
    storage_path: str = Field(..., description="Path in Firebase Storage")

    # Document type classification
    document_type: Optional[str] = Field(None, description="high_school, college, university, etc.")
    academic_year: Optional[str] = Field(None, description="e.g., 2023-2024")

    # Processing status
    processing_status: str = Field(default="uploaded", description="uploaded, processing, completed, failed")
    extraction_status: Optional[str] = Field(None, description="pending, in_progress, completed, failed")
    validation_status: Optional[str] = Field(None, description="pending, passed, failed, needs_review")


class TranscriptCreate(TranscriptBase):
    """Model for creating a new transcript record."""
    pass


class TranscriptUpdate(BaseModel):
    """Model for updating transcript metadata."""
    document_type: Optional[str] = None
    academic_year: Optional[str] = None
    processing_status: Optional[str] = None
    extraction_status: Optional[str] = None
    validation_status: Optional[str] = None

    # Extraction results (set by agent processing)
    extracted_gpa: Optional[float] = Field(None, ge=0.0, le=10.0)
    extracted_credits: Optional[float] = Field(None, ge=0.0)
    extracted_course_count: Optional[int] = Field(None, ge=0)

    # Confidence scores
    extraction_confidence: Optional[float] = Field(None, ge=0.0, le=1.0)
    validation_confidence: Optional[float] = Field(None, ge=0.0, le=1.0)


class Transcript(TranscriptBase):
    """Full transcript model including database fields."""
    id: str
    created_at: datetime
    updated_at: datetime

    # Processing metadata
    processed_at: Optional[datetime] = None
    processed_by: Optional[str] = None  # Agent or user ID

    # Extraction results
    extracted_gpa: Optional[float] = None
    extracted_weighted_gpa: Optional[float] = None
    extracted_credits: Optional[float] = None
    extracted_course_count: Optional[int] = None

    # Confidence scores
    extraction_confidence: Optional[float] = None
    validation_confidence: Optional[float] = None

    # Flags for human review
    needs_review: bool = False
    review_reason: Optional[str] = None

    class Config:
        from_attributes = True


class ProcessingHistory(BaseModel):
    """Processing history entry for transcript."""
    id: Optional[str] = None
    timestamp: datetime
    agent_type: str = Field(..., description="router, extraction, validation, etc.")
    status: str = Field(..., description="started, completed, failed")
    message: Optional[str] = None
    confidence_score: Optional[float] = Field(None, ge=0.0, le=1.0)
    processing_time_ms: Optional[int] = None
    error: Optional[str] = None

    class Config:
        from_attributes = True
