import requests
import os
import json

# Create a dummy file
with open("test_transcript.txt", "w") as f:
    f.write("This is a dummy transcript content.")

url = "http://localhost:8000/upload"
files = {'file': open('test_transcript.txt', 'rb')}

try:
    print("Sending request...")
    response = requests.post(url, files=files)
    print(f"Status Code: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print("Response OK. Validating structure...")
        
        # Validate structure expected by Frontend
        assert data['status'] == 'success'
        result_data = data['data']
        assert 'student_info' in result_data
        assert 'raw_courses' in result_data or 'courses' in result_data
        
        print("SUCCESS: Response structure is valid!")
        print(json.dumps(data, indent=2))
    else:
        print("FAILED: Server returned error")
        print(response.text)
except Exception as e:
    print(f"FAILED: Error interacting with server: {e}")
finally:
    files['file'].close()
    if os.path.exists("test_transcript.txt"):
        os.remove("test_transcript.txt")
