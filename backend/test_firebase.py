import firebase_admin
from firebase_admin import credentials, firestore

# Initialize Firebase Admin SDK
cred = credentials.Certificate('Firebase-key.json')
firebase_admin.initialize_app(cred)

# Test Firestore connection
db = firestore.client()

# Try to access a collection (this will create it if it doesn't exist)
test_ref = db.collection('test').document('test_doc')
test_ref.set({
    'message': 'Firebase connection successful!',
    'timestamp': firestore.SERVER_TIMESTAMP
})

print("✅ Firebase connection successful!")
print("✅ Test document written to Firestore")

# Read it back
doc = test_ref.get()
if doc.exists:
    print(f"✅ Document data: {doc.to_dict()}")
else:
    print("❌ Document does not exist")