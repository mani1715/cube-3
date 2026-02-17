from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Form Models
class BookSessionInput(BaseModel):
    name: str
    email: str
    phone: str
    date: str
    time: str
    notes: str = ""

class VolunteerInput(BaseModel):
    name: str
    email: str
    phone: str
    skills: str
    availability: str
    message: str = ""

class ContactInput(BaseModel):
    name: str
    email: str
    subject: str
    message: str

class CareerApplicationInput(BaseModel):
    name: str
    email: str
    phone: str
    position: str
    experience: str
    resume_url: str = ""
    cover_letter: str = ""

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Form Submission Endpoints
@api_router.post("/book-session")
async def book_session(input: BookSessionInput):
    try:
        doc = input.model_dump()
        doc['id'] = str(uuid.uuid4())
        doc['submitted_at'] = datetime.now(timezone.utc).isoformat()
        await db.session_bookings.insert_one(doc)
        return {"success": True, "message": "Session booked successfully!"}
    except Exception as e:
        logger.error(f"Error booking session: {e}")
        return {"success": False, "message": "Failed to book session. Please try again."}

@api_router.post("/volunteer")
async def submit_volunteer(input: VolunteerInput):
    try:
        doc = input.model_dump()
        doc['id'] = str(uuid.uuid4())
        doc['submitted_at'] = datetime.now(timezone.utc).isoformat()
        await db.volunteer_applications.insert_one(doc)
        return {"success": True, "message": "Volunteer application submitted successfully!"}
    except Exception as e:
        logger.error(f"Error submitting volunteer application: {e}")
        return {"success": False, "message": "Failed to submit application. Please try again."}

@api_router.post("/contact")
async def submit_contact(input: ContactInput):
    try:
        doc = input.model_dump()
        doc['id'] = str(uuid.uuid4())
        doc['submitted_at'] = datetime.now(timezone.utc).isoformat()
        await db.contact_messages.insert_one(doc)
        return {"success": True, "message": "Message sent successfully! We'll get back to you soon."}
    except Exception as e:
        logger.error(f"Error submitting contact form: {e}")
        return {"success": False, "message": "Failed to send message. Please try again."}

@api_router.post("/career-application")
async def submit_career_application(input: CareerApplicationInput):
    try:
        doc = input.model_dump()
        doc['id'] = str(uuid.uuid4())
        doc['submitted_at'] = datetime.now(timezone.utc).isoformat()
        await db.career_applications.insert_one(doc)
        return {"success": True, "message": "Application submitted successfully!"}
    except Exception as e:
        logger.error(f"Error submitting career application: {e}")
        return {"success": False, "message": "Failed to submit application. Please try again."}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()