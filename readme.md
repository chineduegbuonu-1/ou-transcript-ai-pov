# OU - AI Transcripts

## Project Overview

The **OU - AI Transcripts** project is a comprehensive smart transcript parsing system designed to process, analyze, and extract valuable insights from high school transcripts. It leverages a microservices-based architecture with advanced AI agents to automate data extraction and validation.

## 🚀 Quick Start

### Running the Full Application

1. **Start the Backend** (Terminal 1):
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload --port 8000
   ```

2. **Start the Frontend** (Terminal 2):
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Access the Application**:
   - Frontend: [http://localhost:4200](http://localhost:4200)
   - Backend API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

The application will automatically redirect to the upload page where you can drag and drop transcript files for processing.

## Architecture

The system is built as a monorepo with the following components:

### Frontend (`frontend/`)
An Angular 21 application with a complete OU-branded design system, featuring:
- Drag-and-drop file upload with progress tracking
- Interactive results display with export capabilities
- Full component library following University of Oklahoma brand guidelines
- Responsive, accessible design with subtle animations

### Backend (`backend/`)
A FastAPI-based backend service that handles API requests, manages file uploads to Cloud Storage, and orchestrates the processing pipeline.

### Agents (`agents/`)
A collection of specialized AI agents powered by LLMs (Large Language Models) to perform specific tasks:
- **Router Agent**: Analyzes the input and routes it to the appropriate specialized agent.
- **Extraction Agent**: Extracts structured data (grades, courses, student info) from raw transcript text/images.
- **Validation Agent**: Verifies the accuracy of extracted data against defined rules.
- **Executive Agent**: Coordinates complex workflows and high-level decision making.
- **Export Agent**: Formats and exports the final processed data.

### Infrastructure (`infrastructure/`)
Contains Terraform configurations for provisioning Google Cloud Platform (GCP) resources and Cloud Build configuration files (`cloudbuild.yaml`) for CI/CD pipelines.

### Shared Libraries (`libs/`)
Common code and utilities shared across different services.

### Documentation (`docs/`)
Additional architectural diagrams and project documentation.

## Workflow

1.  **Upload**: User uploads a transcript via the Frontend.
2.  **Storage**: File is stored in GCP Cloud Storage.
3.  **Processing Trigger**: File upload triggers a Cloud Pub/Sub event.
4.  **Orchestration**: The Backend or a Cloud Function picks up the event and initiates the workflow.
5.  **AI Analysis**: The Router Agent directs the task to Extraction and Validation agents.
6.  **Review**: Processed data is stored in a database (e.g., Firestore/PostgreSQL) and made available for user review on the Frontend.

## Setup & Installation

### Prerequisites
- Node.js & npm (for Frontend)
- Python 3.9+ (for Backend and Agents)
- Google Cloud SDK (for deployment)
- Terraform (for infrastructure)

### Local Development

#### Frontend
```bash
cd frontend
npm install
npm start
```

#### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

#### Agents
```bash
cd agents
pip install -r requirements.txt
# Run specific agent service
python main.py
```

## Deployment

Deployment is managed via Google Cloud Build. Pushing to the `main` branch triggers the build and deployment pipeline defined in `cloudbuild.yaml` files within each service directory.
