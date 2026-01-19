
class ValidationAgent:
    def validate(self, data: dict) -> dict:
        """
        Validates the extracted data.
        """
        print("Validation Agent: Validating data...")
        
        # Simple mock validation logic
        validated_data = data.copy()
        
        # Calculate/Verify GPA (Simple average for POC)
        courses = validated_data.get("raw_courses", [])
        if courses:
            total_points = 0
            count = 0
            point_map = {"A": 4.0, "B": 3.0, "C": 2.0, "D": 1.0, "F": 0.0}
            
            for course in courses:
                mark = course.get("mark", "F")
                points = point_map.get(mark, 0.0)
                total_points += points
                count += 1
            
            gpa = round(total_points / count, 2) if count > 0 else 0.0
            validated_data["calculated_gpa"] = gpa
            validated_data["validation_status"] = "Passed"
        else:
            validated_data["validation_status"] = "No courses found"

        return validated_data
