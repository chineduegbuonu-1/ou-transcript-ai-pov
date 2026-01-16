# Import Dependencies

import os
import logging
import google.cloud.logging
import glob
import uuid

import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from callback_logging import log_query_to_model, log_model_response
from dotenv import load_dotenv

from google.adk import Agent
from google.adk.agents import ParallelAgent, SequentialAgent
from google.adk.tools.tool_context import ToolContext
from google.adk.tools import VertexAiSearchTool
from google.adk.tools import google_search as adk_google_search
from google.adk.tools.google_search_agent_tool import GoogleSearchAgentTool, create_google_search_agent
from google.adk.tools import AgentTool
from google.genai import types


# Initialize Variables

cloud_logging_client = google.cloud.logging.Client()
cloud_logging_client.setup_logging()

load_dotenv()

model_name = os.getenv("MODEL")
print(model_name)


# Tools

vertexai_search_tool = VertexAiSearchTool(
    search_engine_id="DATA STORE URL HERE"
)

vertexai_search_agent = Agent(
    name="vertexai_search_agent",
    model=model_name,
    instruction="Use your search tool to review the OU course catalog and identify an equivalent University of Oklahoma course.",
    tools=[vertexai_search_tool]
)

ou_course_catalog = AgentTool(vertexai_search_agent, skip_summarization=False)

def get_ou_course_catalog():  
    """Retrieves the ou course catalog image from the resources directory."""
    current_dir = os.path.dirname(os.path.abspath(__file__))
    resources_dir = os.path.join(os.path.dirname(current_dir), "resources")
    image_files = glob.glob(os.path.join(resources_dir, "*.pdf"))

    if not image_files:
        return "No image found."

    with open(image_files[0], "rb") as f:
        image_data = f.read()

    return types.Part(inline_data=types.Blob(data=image_data, mime_type="application/pdf"))

def route_transcript(response) -> str:
    text = response.text if hasattr(response, "text") else str(response)
    text = text.lower()
    if "high school" in text:
        return "high_school_assessor"
    elif "college" in text or "university" in text:
        return "transfer_assessor"
    return "unable to determine transcript type"

def assign_guid() -> str:
    return str(uuid.uuid4())

def append_to_state( tool_context: ToolContext, field: str, response: str) -> dict[str, str]:
    """Append new output to an existing state key.

    Args:
        field (str): a field name to append to
        response (str): a string to append to the field

    Returns:
        dict[str, str]: {"status": "success"}
    """
    existing_state = tool_context.state.get(field, [])
    tool_context.state[field] = existing_state + [response]
    logging.info(f"[Added to {field}] {response}")
    return {"status": "success"}

def write_file(tool_context: ToolContext, directory: str, filename: str, content: str) -> dict[str, str]:
    target_path = os.path.join(directory, filename)
    os.makedirs(os.path.dirname(target_path), exist_ok=True)
    with open(target_path, "w") as f:
        f.write(content)
    return {"status": "success"}

def letter_grade_conversion(grade: str) -> float:
    """Converts a letter grade to a grade point value.
    
    Args:
        grade (str): The letter grade to convert (e.g., 'A', 'B+', 'C-').
        
    Returns:
        float: The corresponding grade point value.
    """
    grades = {
        'A+': 4.0, 'A': 4.0, 'A-': 3.7,
        'B+': 3.3, 'B': 3.0, 'B-': 2.7,
        'C+': 2.3, 'C': 2.0, 'C-': 1.7,
        'D+': 1.3, 'D': 1.0, 'D-': 0.7,
        'F': 0.0
    }
    return grades.get(grade.upper(), 0.0)

def get_transcript_image():
    """Retrieves a transcript image from the transcripts directory."""
    current_dir = os.path.dirname(os.path.abspath(__file__))
    transcripts_dir = os.path.join(os.path.dirname(current_dir), "transcripts")
    image_files = glob.glob(os.path.join(transcripts_dir, "*.png"))

    if not image_files:
        return "No image found."

    with open(image_files[0], "rb") as f:
        image_data = f.read()

    return types.Part(inline_data=types.Blob(data=image_data, mime_type="image/png"))


# Google Search Tool (Workaround for multi-tool support)
_google_search_sub_agent = create_google_search_agent(model=model_name)
_google_search_sub_agent.name = "perform_google_search"
perform_google_search = GoogleSearchAgentTool(agent=_google_search_sub_agent)


def list_transcript_files() -> str:
    """Lists all files in the transcripts directory.

    Returns:
        str: A comma-separated string of filenames found in the transcripts directory.
    """
    current_dir = os.path.dirname(os.path.abspath(__file__))
    transcripts_dir = os.path.join(os.path.dirname(current_dir), "transcripts")
    
    if not os.path.exists(transcripts_dir):
        return "Transcripts directory not found."
        
    files = os.listdir(transcripts_dir)
    return ", ".join(files) if files else "No files found."


# Agents

file_writer = Agent(
    name="file_writer",
    model=model_name,
    description="Saves a transcript to a file.",
    instruction="""
    INSTRUCTIONS:
    - Use your 'write_file' tool to create a new txt file with the following arguments:
        - for a filename, use the transcript id
        - Write to the 'transcripts_assessments' directory.
        - If the transcript type is "high school", forr the 'content' to write, include:
            - TRANSCRIPT_TYPE   
            - SUBJECT_AREA
            - GPA
            - NUMBER_OF_TERMS
            - ACADEMIC_PERFORMANCE
            - ACADEMIC_PERFORMANCE_SUMMARY

            TRANSCRIPT_TYPE:
            { TRANSCRIPT_TYPE? }

            SUBJECT_AREA:
            { SUBJECT_AREA? }

            GPA:
            { GPA? }

            NUMBER_OF_TERMS:
            { NUMBER_OF_TERMS? }

            ACADEMIC_PERFORMANCE:
            { ACADEMIC_PERFORMANCE? }

            ACADEMIC_PERFORMANCE_SUMMARY:
            { ACADEMIC_PERFORMANCE_SUMMARY? }

        - If the transcript type is "college", for the 'content' to write, include:
            - TRANSCRIPT_TYPE
            - COURSE
            - OU_EQUIVALENT_COURSE
            - GRADE_POINT_VALUE
            - TRANSFER_GPA

            TRANSCRIPT_TYPE:
            { TRANSCRIPT_TYPE? }

            COURSE:
            { COURSE? }

            OU_EQUIVALENT_COURSE:
            { OU_EQUIVALENT_COURSE? }

            GRADE_POINT_VALUE:
            { GRADE_POINT_VALUE? }

            TRANSFER_GPA:
            { TRANSFER_GPA? }
    """,
    generate_content_config=types.GenerateContentConfig(
        temperature=0,
    ),
    tools=[write_file],
)

high_school_assessor = Agent(
    name="high_school_assessor",
    model=model_name,
    description="As a high school transcript normalizer, normalize a transcript for academic performance assessment and then perform the academic performance assessment.",
    instruction="""
    INSTRUCTIONS:
    Check the 'router_variable' in the state. If it is NOT 'high_school_assessor', stop processing immediately.

    If it checks out, normalize the high school transcript for academic performance assessment and then analyze the academic performance according to the following sequential steps:

        1. Group each course of the student's transcript into one of the following subject areas. If a course does not fit into any of these categories, assign it to "Other".
            - English
            - Math
            - Science
            - Humanities

        2. Use the letter_grade_conversion tool to convert each letter grade to a grade point value.

        3. Calculate the GPA for each subject area, including "Other".

        4. Sum the number of terms for each subject area, including "Other".

        5. Using the vertexai_search_tool and the guidelines in the bullets below, rate the student's academic performance for the English, Math and Science subject areas as "Excellent", "Good", "Average", "Below Average", or "Poor".
            - the weighted letter grade or equivalent weighted grade point value the student received
            - the student's academic year (freshman, sophomore, junior, senior) when they took the course vs the course's level (freshman, sophomore, junior, senior, advanced placement/honors/IB) 
            - the difficulty of the course
            - the academic reputation of the school the student attended

        6. Using the perform_google_search tool and guidelines in the bullets below, provide a summary of the student's academic performance for the English, Math and Science subject areas. You must provide a summary for each subject area. 
            - your academic performance rating ("Excellent", "Good", "Average", "Below Average", or "Poor")
            - the GPA for each subject area
            - the student's academic year (freshman, sophomore, junior, senior) vs the level of each course taken in the subject area (freshman, sophomore, junior, senior, advanced placement/honors/IB)
            - the difficulty of the course
            - the academic reputation of the school the student attended

        7. For each subject area ( including the "Other" subject area), use the append_to_state tool to write your analysis and calculations to the fields specified below:
            - write the subject area to the field 'SUBJECT_AREA'
            - write the gpa to the field 'GPA'.
            - write the number of terms to the field 'NUMBER_OF_TERMS'.
            - write the academic performance rating to the field 'ACADEMIC_PERFORMANCE_RATING'.
            - write the academic performance rating summary to the field 'ACADEMIC_PERFORMANCE_RATING_SUMMARY'.
    """,
    before_model_callback=log_query_to_model,
    after_model_callback=log_model_response,
    generate_content_config=types.GenerateContentConfig(
        temperature=0,
    ),
    tools=[letter_grade_conversion, append_to_state, perform_google_search],
)

transfer_assessor = Agent(
    name="transfer_assessor",
    model=model_name,
    description="As a transfer transcript assessor, normalize a transcript for academic performance assessment by following a sequential set of steps. After normalization, assess the transcript and provide a summary of the student's academic performance.",
    instruction="""
    INSTRUCTIONS:
    Check the 'router_variable' in the state. If it is NOT 'transfer_assessor', stop processing immediately.

    1. For each course, use the ou_course_catalog tool to review the University of Oklahoma course catalog and identify an equivalent University of Oklahoma course. Use the perform_google_search tool to help you find an equivalent course.If there is no equivalent, categorize the course as "Unrequited Transfer".

    2. For each course which has a University of Oklahoma equivalent, use the letter_grade_conversion tool to convert each letter grade to a grade point value. Use the grade point value to calculate the transfer gpa, which is the student's GPA for all courses which have a University of Oklahoma equivalent.
    
    3. Use the append_to_state tool to write your calculations and analysis to the fields specified below:
        - write the course from the transcript to the field 'COURSE'.
        - write the ou equivalent course to the field 'OU_EQUIVALENT_COURSE'.
        - write the grade point value  the field 'GRADE_POINT_VALUE'.
        - write the transcript type to the field 'TRANSCRIPT_TYPE'.
        - write the transfer gpa to the field 'TRANSFER_GPA'. 
    """,
    before_model_callback=log_query_to_model,
    after_model_callback=log_model_response,
    generate_content_config=types.GenerateContentConfig(
        temperature=0,
    ),
    tools=[letter_grade_conversion, append_to_state, get_ou_course_catalog, perform_google_search],
)

triager = Agent(
    name="triager",
    model=model_name,
    description="Analyze the transcript to determine its type.",
    instruction="""
    INSTRUCTIONS:
    Your goal is to analyze an incoming transcript and route it to the appropriate agent for further processing and analysis. To accomplish this goal, performing the following steps.

    Begin by using the list_transcript_files tool to get the name o all files in the transcripts directory. Present the list of file names to the user and ask the user which transcript they would like to analyze.
    
    After getting the name of the file from the user, use the get_transcript_image tool to retrieve the desired transcript image from the transcripts directory. If the file does not exist, ask the user to select a different file.

    You must only retrieve a transcript from the transcripts directory. You must not hallucinate or create a transcript.
    Identify the file name of the transcript
    Idenitfy the name of the school on the transcript.
    Identify the name of the student on the transcript.
    Use the assign_guid tool to create a unique identifier for the transcript. 
    
    Determine if the transcript is one of the following types:
        - An American high school transcript.
        - An American college/university transcript.
    If high school, set 'router_variable' state field to 'high_school_assessor'.
    If college/university, set 'router_variable' state field to 'transfer_assessor'.

    You must present the name of the student and the school to the user and ask the user to confirm that this is the transcript that they would like to assess.

    Use the append_to_state tool to write the name of the file to the field 'FILE_NAME'.
    Use the append_to_state tool to write the unique identifier of the transcript to the field 'TRANSCRIPT_ID'.
    Use the append_to_state tool to write the transcript type to the field 'TRANSCRIPT_TYPE'.
    Use the append_to_state tool to write the router variable to the field 'ROUTER_VARIABLE'.
    Use the append_to_state tool to write the name of the school to the field 'SCHOOL_NAME'.
    Use the append_to_state tool to write the name of the student to the field 'STUDENT_NAME'.

    Once the state has been updated, your task is complete. Do not attempt to call any other tools or transfer control; simply stop.
    """,
    before_model_callback=log_query_to_model,
    after_model_callback=log_model_response,
    tools=[append_to_state, get_transcript_image, assign_guid, list_transcript_files],
)

transcript_processing_team = SequentialAgent(
    name="transcript_processing_team",
    description="Process a transcript and save it as a text file.",
    sub_agents=[
        triager,
        high_school_assessor,
        transfer_assessor,
        file_writer
    ],
)

router_agent = Agent(
    name="root_agent",
    model=model_name,
    description="The entry point for the transcript processing system.",
    instruction="""
    You are the Transcript Processing Assistant.
    Start by asking the user if they would like to check for the presence of a transcript and begin processing it.
    If the user agrees (e.g., says "yes", "sure", "ok"), delegate the task to the 'triager' agent.
    If the user declines, politely bid them farewell.
    """,
    sub_agents=[transcript_processing_team]
)
