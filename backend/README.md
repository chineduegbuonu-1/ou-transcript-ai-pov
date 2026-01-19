# Backend Service

This directory contains the FastAPI backend service for the OU Transcript AI application.

## Features

- **File Upload**: Accept transcript files (TXT, PDF, images)
- **AI Processing**: Process transcripts through multi-agent pipeline
- **CORS Support**: Configured for Angular frontend communication
- **Agent Orchestration**: Router, Extraction, and Validation agents

## Getting Started

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Run the Development Server

From the project root:

```bash
python -m uvicorn backend.main:app --reload --port 8000
```

Or from the backend directory:

```bash
cd backend
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`

### 3. API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### POST `/upload`

Upload and process a transcript file.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: file (UploadFile)

**Response:**
```json
{
  "filename": "transcript.txt",
  "status": "success",
  "message": "Transcript processed successfully.",
  "data": {
    "student_info": {
      "name": "Jane Doe",
      "student_id": "123456789",
      "dob": "2006-05-15",
      "school": "Oklahoma High School"
    },
    "raw_courses": [
      {
        "year": "2022-2023",
        "grade": "09",
        "course": "English I",
        "mark": "A",
        "credit": 1.0
      }
    ],
    "calculated_gpa": 3.5,
    "validation_status": "Passed"
  }
}
```

## CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:4200` (Angular dev server)
- `http://127.0.0.1:4200`

## Agent Pipeline

1. **Router Agent**: Determines document type
2. **Extraction Agent**: Extracts student info and course data
3. **Validation Agent**: Validates data and calculates GPA

## File Storage

Uploaded files are temporarily stored in `backend/temp_uploads/`

## Testing

Test the upload endpoint:

```bash
cd backend
python test_upload.py
```

Validate response structure:

```bash
python validate_poc.py
```

