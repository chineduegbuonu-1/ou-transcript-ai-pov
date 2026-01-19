"""
Agents Service - FastAPI application for transcript processing agents.
Provides endpoints for routing, extraction, and validation of transcripts.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any

from router_agent import RouterAgent
from extraction_agent import ExtractionAgent
from validation_agent import ValidationAgent

app = FastAPI(
    title="OU Transcript AI - Agents Service",
    description="AI agents for transcript routing, extraction, and validation",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize agents
router_agent = RouterAgent()
extraction_agent = ExtractionAgent()
validation_agent = ValidationAgent()


# Request/Response Models
class RouteRequest(BaseModel):
    file_path: str


class RouteResponse(BaseModel):
    document_type: str


class ExtractRequest(BaseModel):
    file_path: str
    document_type: str


class ExtractResponse(BaseModel):
    student_info: Dict[str, Any]
    raw_courses: List[Dict[str, Any]]


class ValidateRequest(BaseModel):
    data: Dict[str, Any]


class ValidateResponse(BaseModel):
    student_info: Dict[str, Any]
    raw_courses: List[Dict[str, Any]]
    calculated_gpa: Optional[float] = None
    validation_status: str


class ProcessRequest(BaseModel):
    file_path: str


class ProcessResponse(BaseModel):
    document_type: str
    student_info: Dict[str, Any]
    raw_courses: List[Dict[str, Any]]
    calculated_gpa: Optional[float] = None
    validation_status: str


# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint for Cloud Run."""
    return {"status": "healthy", "service": "agents"}


# Agent endpoints
@app.post("/api/route", response_model=RouteResponse)
async def route_document(request: RouteRequest):
    """Route a document to determine its type."""
    try:
        document_type = router_agent.route(request.file_path)
        return RouteResponse(document_type=document_type)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/extract", response_model=ExtractResponse)
async def extract_data(request: ExtractRequest):
    """Extract data from a document."""
    try:
        result = extraction_agent.extract(request.file_path, request.document_type)
        return ExtractResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/validate", response_model=ValidateResponse)
async def validate_data(request: ValidateRequest):
    """Validate extracted data."""
    try:
        result = validation_agent.validate(request.data)
        return ValidateResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/process", response_model=ProcessResponse)
async def process_transcript(request: ProcessRequest):
    """
    Process a transcript through the full pipeline:
    1. Route - Determine document type
    2. Extract - Extract data from document
    3. Validate - Validate and calculate GPA
    """
    try:
        # Step 1: Route
        document_type = router_agent.route(request.file_path)

        # Step 2: Extract
        extracted_data = extraction_agent.extract(request.file_path, document_type)

        # Step 3: Validate
        validated_data = validation_agent.validate(extracted_data)

        return ProcessResponse(
            document_type=document_type,
            **validated_data
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)
