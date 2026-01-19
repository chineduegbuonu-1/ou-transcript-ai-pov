"""Pydantic models for data validation and serialization."""

from .student import Student, StudentCreate, StudentUpdate
from .institution import Institution, InstitutionCreate, InstitutionUpdate
from .transcript import Transcript, TranscriptCreate, TranscriptUpdate
from .course import Course, CourseCreate, CourseUpdate
from .grading_scale import GradingScale, GradingScaleCreate, GradingScaleMapping
from .academic_calendar import AcademicCalendar, AcademicCalendarCreate, AcademicTerm

__all__ = [
    'Student', 'StudentCreate', 'StudentUpdate',
    'Institution', 'InstitutionCreate', 'InstitutionUpdate',
    'Transcript', 'TranscriptCreate', 'TranscriptUpdate',
    'Course', 'CourseCreate', 'CourseUpdate',
    'GradingScale', 'GradingScaleCreate', 'GradingScaleMapping',
    'AcademicCalendar', 'AcademicCalendarCreate', 'AcademicTerm'
]
