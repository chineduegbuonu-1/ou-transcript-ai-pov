import requests
import os

# Create a dummy file
with open("test_transcript.txt", "w") as f:
    f.write("This is a dummy transcript content.")

url = "http://localhost:8000/upload"
files = {'file': open('test_transcript.txt', 'rb')}

try:
    response = requests.post(url, files=files)
    print(f"Status Code: {response.status_code}")
    print("Response JSON:")
    print(response.json())
except Exception as e:
    print(f"Error: {e}")
finally:
    files['file'].close()
    os.remove("test_transcript.txt")
