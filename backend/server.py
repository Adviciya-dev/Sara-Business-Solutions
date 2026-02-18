from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
import jwt
import bcrypt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Settings
JWT_SECRET = os.environ.get('JWT_SECRET', 'sara_default_secret')
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 24

# Admin credentials
ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'sara@admin2024')

# Create the main app
app = FastAPI(title="SARA Business Solutions API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBearer()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ==================== MODELS ====================

class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    token: str
    user: Dict[str, Any]

class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    message: Optional[str] = None
    source: str = "contact_form"
    service_interest: Optional[str] = None

class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: Optional[str] = None
    phone: Optional[str] = None
    message: Optional[str] = None
    source: str
    service_interest: Optional[str] = None
    status: str = "new"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class NewsletterSubscribe(BaseModel):
    email: EmailStr

class ChatMessage(BaseModel):
    message: str
    session_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    session_id: str

class WizardResult(BaseModel):
    area: str
    company_size: str
    challenge: str

class AnalyticsData(BaseModel):
    total_leads: int
    leads_by_source: Dict[str, int]
    leads_by_status: Dict[str, int]
    leads_this_month: int
    conversion_rate: float
    recent_leads: List[Dict[str, Any]]

# ==================== AUTH ====================

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def create_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRATION_HOURS)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)

def decode_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    payload = decode_token(token)
    return payload

# ==================== AUTH ROUTES ====================

@api_router.post("/auth/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    if request.username != ADMIN_USERNAME or request.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_token({"sub": request.username, "role": "admin"})
    return {
        "token": token,
        "user": {"username": request.username, "role": "admin"}
    }

@api_router.get("/auth/validate")
async def validate_token(current_user: dict = Depends(get_current_user)):
    return {"valid": True, "user": current_user}

# ==================== LEADS ROUTES ====================

@api_router.post("/leads", response_model=Lead)
async def create_lead(lead_data: LeadCreate):
    lead = Lead(**lead_data.model_dump())
    doc = lead.model_dump()
    await db.leads.insert_one(doc)
    logger.info(f"New lead created: {lead.email}")
    return lead

@api_router.get("/leads", response_model=List[Lead])
async def get_leads(
    status: Optional[str] = None,
    source: Optional[str] = None,
    limit: int = 100,
    current_user: dict = Depends(get_current_user)
):
    query = {}
    if status:
        query["status"] = status
    if source:
        query["source"] = source
    
    leads = await db.leads.find(query, {"_id": 0}).sort("created_at", -1).limit(limit).to_list(limit)
    return leads

@api_router.patch("/leads/{lead_id}")
async def update_lead(
    lead_id: str,
    status: str,
    current_user: dict = Depends(get_current_user)
):
    result = await db.leads.update_one(
        {"id": lead_id},
        {"$set": {"status": status}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead updated successfully"}

@api_router.delete("/leads/{lead_id}")
async def delete_lead(
    lead_id: str,
    current_user: dict = Depends(get_current_user)
):
    result = await db.leads.delete_one({"id": lead_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead deleted successfully"}

# ==================== NEWSLETTER ROUTES ====================

@api_router.post("/newsletter/subscribe")
async def subscribe_newsletter(data: NewsletterSubscribe):
    existing = await db.newsletter.find_one({"email": data.email})
    if existing:
        return {"message": "Already subscribed", "status": "existing"}
    
    doc = {
        "id": str(uuid.uuid4()),
        "email": data.email,
        "subscribed_at": datetime.now(timezone.utc).isoformat(),
        "active": True
    }
    await db.newsletter.insert_one(doc)
    logger.info(f"New newsletter subscription: {data.email}")
    return {"message": "Successfully subscribed", "status": "new"}

@api_router.get("/newsletter/subscribers")
async def get_subscribers(current_user: dict = Depends(get_current_user)):
    subscribers = await db.newsletter.find({"active": True}, {"_id": 0}).to_list(1000)
    return subscribers

# ==================== CHATBOT ROUTES ====================

@api_router.post("/chat", response_model=ChatResponse)
async def chat(message_data: ChatMessage):
    session_id = message_data.session_id or str(uuid.uuid4())
    user_message = message_data.message.lower()
    
    # Store message in conversation history
    conversation_doc = {
        "session_id": session_id,
        "role": "user",
        "content": message_data.message,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }
    await db.chat_history.insert_one(conversation_doc)
    
    # Try to use OpenAI GPT-5.2 via emergent integrations
    try:
        from emergentintegrations.llm.chat import LlmChat, UserMessage
        
        api_key = os.environ.get('EMERGENT_LLM_KEY')
        if api_key:
            system_message = """You are Kaleem, the AI assistant for SARA Business Solutions - a leading Saudi digital solutions provider.

RESPONSE STYLE:
- Be CONCISE: Max 2-3 short sentences per point
- Use bullet points for lists
- Give direct answers first, then brief explanation
- If asked about services, give 1-2 key benefits only
- For complex topics, break into numbered steps

SERVICES (mention 1-2 key benefits only):
• MUQEEM: Visa & expatriate management → 70% faster processing, 100% compliance
• BAYZAT: HR, payroll, insurance → 80% admin time saved, WPS compliant
• RASID: Fleet tracking → 40% cost reduction, real-time GPS
• Cloud PBX: Business phone system → 60% cost savings, work from anywhere
• Kaleem: That's me! 24/7 AI support
• Digital Marketing: SEO/AEO/GEO, content, growth marketing
• Web & Mobile: Custom development, apps

FOR BOOKING/CONSULTATION:
Say: "I can help you schedule a consultation! Please share your name, email, and preferred time, or click 'Book a Demo' button."

LANGUAGE: Match user's language (Arabic/English). For Arabic, use Saudi dialect.

Remember: Short, helpful, actionable responses. No long paragraphs."""

            chat = LlmChat(
                api_key=api_key,
                session_id=session_id,
                system_message=system_message
            ).with_model("openai", "gpt-5.2")
            
            user_msg = UserMessage(text=message_data.message)
            response = await chat.send_message(user_msg)
            
            # Store AI response
            ai_doc = {
                "session_id": session_id,
                "role": "assistant",
                "content": response,
                "timestamp": datetime.now(timezone.utc).isoformat()
            }
            await db.chat_history.insert_one(ai_doc)
            
            return ChatResponse(response=response, session_id=session_id)
    except Exception as e:
        logger.error(f"LLM error: {e}")
    
    # Fallback to rule-based responses
    response = get_fallback_response(user_message)
    
    # Store fallback response
    ai_doc = {
        "session_id": session_id,
        "role": "assistant",
        "content": response,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }
    await db.chat_history.insert_one(ai_doc)
    
    return ChatResponse(response=response, session_id=session_id)

def get_fallback_response(message: str) -> str:
    if any(word in message for word in ["muqeem", "مقيم", "visa", "expatriate"]):
        return "**MUQEEM** - Expatriate Management\n\n• 70% faster visa processing\n• 100% compliance rate\n• Auto-renewal reminders\n\nWant to see a demo?"
    elif any(word in message for word in ["tamm", "تم", "abu dhabi"]):
        return "**TAMM** - Abu Dhabi Government Services\n\n• Trade license management\n• Employee visa processing\n• Single portal access\n\nHow can I help you with TAMM?"
    elif any(word in message for word in ["bayzat", "بيزات", "hr", "payroll", "salary"]):
        return "**BAYZAT** - HR & Payroll Platform\n\n• 80% admin time saved\n• WPS compliant\n• Health insurance included\n\nWant to learn more?"
    elif any(word in message for word in ["rasid", "راصد", "fleet", "tracking", "vehicle"]):
        return "**RASID** - Fleet Management\n\n• Real-time GPS tracking\n• 40% cost reduction\n• Driver behavior monitoring\n\nInterested in a demo?"
    elif any(word in message for word in ["cloud pbx", "phone", "telecom", "call"]):
        return "**Cloud PBX** - Business Phone System\n\n• 60% cost savings\n• Work from anywhere\n• HD voice & video\n\nWant to learn more?"
    elif any(word in message for word in ["seo", "marketing", "website", "digital"]):
        return "**Digital Marketing Services:**\n\n1. SEO/AEO/GEO - Search optimization\n2. Growth Marketing - Paid ads\n3. Content Marketing - Articles & videos\n4. Web/Mobile Development\n\nWhich interests you?"
    elif any(word in message for word in ["meeting", "consultation", "contact", "book", "demo"]):
        return "Happy to help! To book a consultation:\n\n1. Share your name & email\n2. Or click 'Book a Demo' button\n3. Our team responds within 24 hours\n\nWhat's your email?"
    elif any(word in message for word in ["price", "cost", "pricing", "سعر"]):
        return "Pricing depends on your needs:\n\n• Company size\n• Features required\n• Implementation scope\n\nBook a free consultation for a custom quote!"
    elif any(word in message for word in ["مرحبا", "اهلا", "hello", "hi", "hey"]):
        return "Hello! 👋 I'm Kaleem, SARA's AI assistant.\n\nI can help with:\n• Government portals (MUQEEM, TAMM)\n• HR & Payroll (BAYZAT)\n• Fleet tracking (RASID)\n• Business phones (Cloud PBX)\n\nWhat interests you?"
    else:
        return "I'm Kaleem, SARA's AI assistant! 🤖\n\nOur solutions:\n1. **MUQEEM** - Visa management\n2. **BAYZAT** - HR & payroll\n3. **RASID** - Fleet tracking\n4. **Cloud PBX** - Business phones\n5. **AI & Marketing** - Digital growth\n\nWhich would you like to explore?"

@api_router.get("/chat/history/{session_id}")
async def get_chat_history(session_id: str):
    history = await db.chat_history.find(
        {"session_id": session_id}, 
        {"_id": 0}
    ).sort("timestamp", 1).to_list(100)
    return history

# ==================== WIZARD ROUTES ====================

@api_router.post("/wizard/recommend")
async def get_recommendations(result: WizardResult):
    recommendations = []
    
    area_to_services = {
        "government": ["muqeem", "tamm"],
        "hr": ["bayzat", "solut"],
        "fleet": ["rasid"],
        "telecom": ["cloud-pbx"],
        "marketing": ["seo-aeo-geo", "content-marketing", "growth-marketing", "web-development"],
        "ai": ["kaleem"]
    }
    
    recommendations = area_to_services.get(result.area, [])
    
    # Add AI recommendation for large companies or AI-related challenges
    if result.company_size == "large" and "kaleem" not in recommendations:
        recommendations.append("kaleem")
    
    if result.challenge == "aiIntro" and "kaleem" not in recommendations:
        recommendations.append("kaleem")
    
    return {"recommended_services": recommendations}

# ==================== ANALYTICS ROUTES ====================

@api_router.get("/analytics", response_model=AnalyticsData)
async def get_analytics(current_user: dict = Depends(get_current_user)):
    # Total leads
    total_leads = await db.leads.count_documents({})
    
    # Leads by source
    source_pipeline = [
        {"$group": {"_id": "$source", "count": {"$sum": 1}}}
    ]
    source_results = await db.leads.aggregate(source_pipeline).to_list(100)
    leads_by_source = {item["_id"]: item["count"] for item in source_results}
    
    # Leads by status
    status_pipeline = [
        {"$group": {"_id": "$status", "count": {"$sum": 1}}}
    ]
    status_results = await db.leads.aggregate(status_pipeline).to_list(100)
    leads_by_status = {item["_id"]: item["count"] for item in status_results}
    
    # Leads this month
    start_of_month = datetime.now(timezone.utc).replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    leads_this_month = await db.leads.count_documents({
        "created_at": {"$gte": start_of_month.isoformat()}
    })
    
    # Conversion rate (contacted or converted / total)
    converted = leads_by_status.get("converted", 0) + leads_by_status.get("contacted", 0)
    conversion_rate = (converted / total_leads * 100) if total_leads > 0 else 0
    
    # Recent leads
    recent_leads = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).limit(10).to_list(10)
    
    return AnalyticsData(
        total_leads=total_leads,
        leads_by_source=leads_by_source,
        leads_by_status=leads_by_status,
        leads_this_month=leads_this_month,
        conversion_rate=round(conversion_rate, 2),
        recent_leads=recent_leads
    )

# ==================== CONTACT ROUTES ====================

@api_router.post("/contact")
async def submit_contact(lead_data: LeadCreate):
    lead_data.source = "contact_form"
    lead = Lead(**lead_data.model_dump())
    doc = lead.model_dump()
    await db.leads.insert_one(doc)
    logger.info(f"Contact form submission: {lead.email}")
    return {"message": "Thank you for contacting us. We'll get back to you soon!", "lead_id": lead.id}

# ==================== HEALTH CHECK ====================

@api_router.get("/")
async def root():
    return {"message": "SARA Business Solutions API", "status": "healthy"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}

# Include router
app.include_router(api_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
