import time

class ExtractionAgent:
    def extract(self, file_path: str, doc_type: str) -> dict:
        """
        Extracts data from the transcript.
        """
        print(f"Extraction Agent: extracting data from {file_path} as {doc_type}")
        time.sleep(1) # Simulate processing
        
        # Mock extracted data
        return {
            "student_info": {
                "name": "Jane Doe",
                "student_id": "123456789",
                "dob": "2006-05-15",
                "school": "Oklahoma High School"
            },
            "raw_courses": [
                {"year": "2022-2023", "grade": "09", "course": "English I", "mark": "A", "credit": 1.0},
                {"year": "2022-2023", "grade": "09", "course": "Algebra I", "mark": "B", "credit": 1.0},
                {"year": "2022-2023", "grade": "09", "course": "Physical Science", "mark": "A", "credit": 1.0},
                {"year": "2022-2023", "grade": "09", "course": "World History", "mark": "A", "credit": 1.0},
                 {"year": "2023-2024", "grade": "10", "course": "English II", "mark": "A", "credit": 1.0},
                {"year": "2023-2024", "grade": "10", "course": "Geometry", "mark": "A", "credit": 1.0}
            ]
        }
