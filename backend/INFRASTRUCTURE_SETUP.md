\# Infrastructure Setup Guide - OU Transcript AI



Quick guide for GCP infrastructure setup tasks completed on January 21, 2026.



\## 1. Add Firebase Authentication Users



\*\*Purpose:\*\* Create demo accounts for testing authentication flow



\*\*Steps:\*\*

1\. Go to Firebase Console → Authentication → Users

2\. Click "Add user"

3\. Create these accounts:

&nbsp;  - `demo-admin@ou.edu`

&nbsp;  - `demo-user@ou.edu`

&nbsp;  - `member@ou.edu`

4\. Set passwords for each account



\*\*Verification:\*\* Users appear in the Users list with "Created" date







**The next documentation is for creating GCS bucket:**





\## 2. Create GCS Bucket for Transcript Storage



\*\*Purpose:\*\* Cloud Storage bucket for document processing pipeline



\*\*Steps:\*\*

1\. Go to GCP Console → Cloud Storage → Buckets

2\. Click "Create bucket"

3\. Configure:

&nbsp;  - \*\*Name:\*\* `ou-transcript-ai-transcripts-dev`

&nbsp;  - \*\*Location:\*\* us (multi-region)

&nbsp;  - \*\*Storage class:\*\* Standard

&nbsp;  - \*\*Access control:\*\* Uniform

&nbsp;  - \*\*Public access:\*\* Prevent public access

4\. Click "Create"

5\. Inside bucket, create folders:

&nbsp;  - `inbox/` (incoming transcripts)

&nbsp;  - `outbox/` (processed transcripts)



\*\*Verification:\*\* Bucket appears in Cloud Storage browser with both folders



\*\*FERPA Compliance Notes:\*\*

\- Bucket configured with private access only

\- To discuss with architect: Object versioning, lifecycle policies, CMEK encryption







The Final Documentation is for creating a Pub/Sub topic:





3\. Create Pub/Sub Topic for Upload Notifications



\*\*Purpose:\*\* Message queue for transcript upload events



\*\*Steps:\*\*

1\. Go to GCP Console → Pub/Sub → Topics

2\. Click "Create topic"

3\. Configure:

&nbsp;  - \*\*Topic ID:\*\* `transcript-upload-notifications`

&nbsp;  - \*\*Add default subscription:\*\* ✓ Checked

4\. Click "Create"



\*\*Verification:\*\* Topic appears in Topics list



\*\*Usage:\*\* This topic will receive messages when transcripts are uploaded to the inbox/ folder 



