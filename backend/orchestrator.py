import sys
import os

# Add agents directory to path so we can import them
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from agents.router_agent import RouterAgent
from agents.extraction_agent import ExtractionAgent
from agents.validation_agent import ValidationAgent

class WorkflowOrchestrator:
    def __init__(self):
        self.router = RouterAgent()
        self.extractor = ExtractionAgent()
        self.validator = ValidationAgent()
    
    def process_transcript(self, file_path: str):
        print(f"Orchestrator: Starting process for {file_path}")
        
        # Step 1: Route
        doc_type = self.router.route(file_path)
        
        # Step 2: Extract
        extracted_data = self.extractor.extract(file_path, doc_type)
        
        # Step 3: Validate
        final_result = self.validator.validate(extracted_data)
        
        return final_result
