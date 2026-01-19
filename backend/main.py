from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import shutil
import os
import time
import uuid

app = FastAPI(title="OU Transcript AI API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200", "http://127.0.0.1:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for demo (replace with database in production)
uploaded_files_db = {}
extraction_results_db = {}
courses_database = []

# Models
class StudentInfo(BaseModel):
    name: str
    student_id: str
    dob: str
    school: str

class Course(BaseModel):
    name: str
    credits: float
    grade: str
    gpa_points: float
    level: str

class ExtractionResult(BaseModel):
    student_info: StudentInfo
    courses: List[Course]
    cumulative_gpa: float
    total_courses: int
    total_credits: float
    validation_status: str

class CourseDefinition(BaseModel):
    id: Optional[str] = None
    name: str
    code: str
    credits: float
    category: str
    description: Optional[str] = None

# Mount the frontend directory to serve static files
# We mount it at the root for simplicity in this POC
# Ensure 'frontend' directory exists and has index.html
app.mount("/static", StaticFiles(directory="../frontend"), name="static")

@app.get("/")
async def root():
    # Serve the index.html
    with open("../frontend/index.html", "r") as f:
        return HTMLResponse(content=f.read())

@app.post("/api/upload")
async def api_upload_file(file: UploadFile = File(...)):
    """
    Upload a transcript file (PDF or image) via API
    """
    # Validate file type
    allowed_types = ["application/pdf", "image/jpeg", "image/png"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed types: PDF, JPEG, PNG"
        )

    # Validate file size (10MB max)
    file.file.seek(0, 2)
    file_size = file.file.tell()
    file.file.seek(0)

    if file_size > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="File size exceeds 10MB limit"
        )

    # Generate unique file ID
    file_id = str(uuid.uuid4())
    file_extension = os.path.splitext(file.filename)[1]

    # Create temp_uploads directory
    os.makedirs("temp_uploads", exist_ok=True)
    file_path = f"temp_uploads/{file_id}{file_extension}"

    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Store metadata
    uploaded_files_db[file_id] = {
        "id": file_id,
        "filename": file.filename,
        "path": file_path,
        "size": file_size,
        "content_type": file.content_type
    }

    return JSONResponse(
        status_code=201,
        content={
            "file_id": file_id,
            "filename": file.filename,
            "size": file_size,
            "message": "File uploaded successfully"
        }
    )


@app.post("/api/extract")
async def api_extract_transcript(file_id: str):
    """
    Extract data from uploaded transcript using AI
    For now, returns mock data matching the sample transcript
    """
    if file_id not in uploaded_files_db:
        raise HTTPException(
            status_code=404,
            detail="File not found"
        )

    # TODO: Implement actual AI extraction using agents
    # For now, return mock data from the sample transcript

    mock_result = ExtractionResult(
        student_info=StudentInfo(
            name="Emily Smith",
            student_id="675318",
            dob="12/5/2005",
            school="Norman High School"
        ),
        courses=[
            Course(name="English I", credits=1.0, grade="B", gpa_points=3.00, level="Regular"),
            Course(name="Algebra I", credits=1.0, grade="B", gpa_points=3.00, level="Regular"),
            Course(name="Physical Science", credits=1.0, grade="A-", gpa_points=3.70, level="Regular"),
            Course(name="World Geography", credits=1.0, grade="A-", gpa_points=3.70, level="Regular"),
            Course(name="Spanish I", credits=1.0, grade="B", gpa_points=3.00, level="Regular"),
            Course(name="Health", credits=0.5, grade="B+", gpa_points=3.30, level="Regular"),
            Course(name="English II", credits=1.0, grade="B+", gpa_points=3.30, level="Regular"),
            Course(name="Geometry", credits=1.0, grade="B", gpa_points=3.00, level="Regular"),
            Course(name="Biology", credits=1.0, grade="B+", gpa_points=3.30, level="Regular"),
            Course(name="World History", credits=1.0, grade="B", gpa_points=3.00, level="Regular"),
            Course(name="Web Design", credits=0.5, grade="A-", gpa_points=3.70, level="Regular"),
            Course(name="Spanish II", credits=1.0, grade="A-", gpa_points=3.70, level="Regular"),
            Course(name="English III", credits=1.0, grade="B+", gpa_points=3.30, level="Regular"),
            Course(name="Algebra II", credits=1.0, grade="B", gpa_points=3.00, level="Regular"),
            Course(name="Chemistry", credits=1.0, grade="B-", gpa_points=2.70, level="Regular"),
            Course(name="U.S. History", credits=1.0, grade="B", gpa_points=2.70, level="Regular"),
            Course(name="Psychology", credits=0.5, grade="B", gpa_points=3.00, level="Regular"),
            Course(name="Computer Science", credits=1.0, grade="B-", gpa_points=2.70, level="Regular"),
            Course(name="English IV", credits=1.0, grade="B-", gpa_points=2.70, level="Regular"),
            Course(name="Pre-Calculus", credits=1.0, grade="B-", gpa_points=2.70, level="Regular"),
        ],
        cumulative_gpa=3.14,
        total_courses=21,
        total_credits=21.5,
        validation_status="Passed"
    )

    # Store result
    extraction_results_db[file_id] = mock_result.dict()

    return mock_result


@app.get("/api/extraction/{file_id}")
async def api_get_extraction_result(file_id: str):
    """
    Get extraction results for a file
    """
    if file_id not in extraction_results_db:
        raise HTTPException(
            status_code=404,
            detail="Extraction results not found"
        )

    return extraction_results_db[file_id]


# Course Management Endpoints

@app.get("/api/courses")
async def get_courses():
    """
    Get all course definitions
    """
    return {"courses": courses_database}


@app.post("/api/courses")
async def create_course(course: CourseDefinition):
    """
    Create a new course definition
    """
    course.id = str(uuid.uuid4())
    courses_database.append(course.dict())

    return JSONResponse(
        status_code=201,
        content={"message": "Course created successfully", "course": course.dict()}
    )


@app.put("/api/courses/{course_id}")
async def update_course(course_id: str, course: CourseDefinition):
    """
    Update a course definition
    """
    for idx, existing_course in enumerate(courses_database):
        if existing_course["id"] == course_id:
            course.id = course_id
            courses_database[idx] = course.dict()
            return {"message": "Course updated successfully", "course": course.dict()}

    raise HTTPException(status_code=404, detail="Course not found")


@app.delete("/api/courses/{course_id}")
async def delete_course(course_id: str):
    """
    Delete a course definition
    """
    for idx, course in enumerate(courses_database):
        if course["id"] == course_id:
            courses_database.pop(idx)
            return {"message": "Course deleted successfully"}

    raise HTTPException(status_code=404, detail="Course not found")


@app.post("/api/courses/import")
async def import_courses(file: UploadFile = File(...)):
    """
    Import courses from CSV file
    Format: name,code,credits,category,description
    """
    if not file.filename.endswith('.csv'):
        raise HTTPException(
            status_code=400,
            detail="File must be a CSV"
        )

    # Read CSV and parse courses
    # TODO: Implement CSV parsing

    return {"message": "Courses imported successfully", "count": 0}


@app.post("/upload")
async def upload_transcript(file: UploadFile = File(...)):
    """Legacy upload endpoint - calls new API endpoint"""
    return await api_upload_file(file)
