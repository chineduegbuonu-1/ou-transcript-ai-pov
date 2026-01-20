--Firebase Setup Guide

Quick guide to get Firebase working locally for the OU Transcript AI project.



 What You should Need- Python 3.x- Access to Firebase Console (project: ou-transcript-ai-pov-dev-8d794)- Repo cloned locally



--Firebase Console Setup



   ---Storage1. Go to Firebase Console → Storage2. Create these folders:   - `inbox/` (for uploads)   - `outbox/` (for processed files)   - `unprocessed/` (pending processing)

  --- Firestore Database1. Firebase Console → Firestore Database → Create Database2. Start in production mode3. Set security rules to require authentication:rules\_version = '2';service cloud.firestore {match /databases/{database}/documents {match /{document=\*\*} {allow read, write: if request.auth != null;}}}



--for Local Setup



--- Get Your Service Account Key1. Firebase Console → Project Settings (gear icon) → Service Accounts2. Click "Generate new private key"3. Save as `Firebase-key.json` in the `backend/` folder4. \*\*Don't commit this file to Git\*\* (already in .gitignore)

Set Environment VariablePoint to your service account key:



\*\*Windows CMD:\*\*```bashset GOOGLE\_APPLICATION\_CREDENTIALS=C:\\Users\\YOUR\_USERNAME\\git-projects\\ou-transcript-ai-pov-dev\\backend\\Firebase-key.jsonWindows PowerShell:$env:GOOGLE\_APPLICATION\_CREDENTIALS="C:\\Users\\YOUR\_USERNAME\\git-projects\\ou-transcript-ai-pov-dev\\backend\\Firebase-key.json"



To Verify it's set:echo %GOOGLE\_APPLICATION\_CREDENTIALS% # Windows CMDInstall Firebase SDKpip install firebase-admin --break-system-packagesTest ItRun the test script:cd backendpython test\_firebase.pyYou should see:Firebase connection successful!

Test document written to FirestoreDocument data: {...}Check Firebase Console → Firestore to see the test document.Important NotesEach developer needs their own service account keyNever commit Firebase-key.json to Git



Note: If you accidentally commit the key, revoke it immediately in Firebase Console and generate a new one

For Troubleshooting"Cannot find the path specified"Check that the path in GOOGLE\_APPLICATION\_CREDENTIALS is correct (use full path)"Authentication failed"Regenerate the service account key"Module not found"Run pip install firebase-admin --break-system-packages

