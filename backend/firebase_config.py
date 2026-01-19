"""
Firebase configuration and initialization.

This module handles Firebase Admin SDK setup for Firestore and Firebase Storage.
"""

import os
from pathlib import Path
import firebase_admin
from firebase_admin import credentials, firestore, storage
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Firebase initialization flag
_initialized = False
_db = None
_bucket = None


def initialize_firebase():
    """
    Initialize Firebase Admin SDK with credentials.

    Requires either:
    - FIREBASE_CREDENTIALS_PATH environment variable pointing to JSON file
    - Or default credentials from application default credentials
    """
    global _initialized, _db, _bucket

    if _initialized:
        return _db, _bucket

    try:
        # Check for credentials file path
        cred_path = os.getenv('FIREBASE_CREDENTIALS_PATH')

        if cred_path and Path(cred_path).exists():
            # Initialize with service account credentials
            cred = credentials.Certificate(cred_path)

            # Get storage bucket name from env or use default
            storage_bucket = os.getenv('FIREBASE_STORAGE_BUCKET')

            firebase_admin.initialize_app(cred, {
                'storageBucket': storage_bucket
            })

            print(f"✅ Firebase initialized with credentials from {cred_path}")
        else:
            # Initialize with application default credentials
            firebase_admin.initialize_app()
            print("✅ Firebase initialized with default credentials")

        # Get Firestore database instance
        _db = firestore.client()

        # Get Storage bucket instance
        _bucket = storage.bucket()

        _initialized = True

        return _db, _bucket

    except Exception as e:
        print(f"❌ Error initializing Firebase: {e}")
        print("Note: Firebase requires valid credentials to function.")
        print("Set FIREBASE_CREDENTIALS_PATH in .env or use application default credentials")
        # Return None for now - endpoints will handle gracefully
        return None, None


def get_firestore_db():
    """Get Firestore database instance."""
    global _db
    if not _initialized:
        initialize_firebase()
    return _db


def get_storage_bucket():
    """Get Firebase Storage bucket instance."""
    global _bucket
    if not _initialized:
        initialize_firebase()
    return _bucket


def is_firebase_initialized():
    """Check if Firebase has been initialized."""
    return _initialized


# Collection names as constants
class Collections:
    """Firestore collection names."""
    STUDENTS = "students"
    INSTITUTIONS = "institutions"
    TRANSCRIPTS = "transcripts"
    COURSES = "courses"
    TRANSFER_MAPPINGS = "transfer_course_mappings"

    # Subcollection names
    class Subcollections:
        # Under students
        STUDENT_TRANSCRIPTS = "transcripts"
        STUDENT_COURSES = "courses"

        # Under institutions
        GRADING_SCALES = "grading_scales"
        ACADEMIC_CALENDARS = "academic_calendars"
        INSTITUTION_COURSES = "courses"

        # Under transcripts
        PROCESSING_HISTORY = "processing_history"
        EXTRACTED_COURSES = "extracted_courses"
