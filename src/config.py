"""
Configuration for OU Transcript Processing System
"""
import os

# GCP Configuration
GCP_PROJECT_ID = os.getenv('GCP_PROJECT_ID', 'gcp-coe-tf-foundation')
BIGQUERY_DATASET = 'student_transcripts'

# Gemini Configuration
GEMINI_MODEL = 'gemini-2.5-flash'
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', '')

# Table Names
TRANSCRIPTS_TABLE = 'transcripts'
DECISIONS_TABLE = 'admission_decisions'