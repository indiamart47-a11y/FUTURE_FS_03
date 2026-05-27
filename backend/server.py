from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import logging
import uuid
import bcrypt
import jwt
from datetime import datetime, timezone, timedelta
from typing import List, Optional, Annotated, Any

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, Query
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict, BeforeValidator
from bson import ObjectId


# ---------- Logging ----------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


# ---------- MongoDB ----------
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]


# ---------- Constants ----------
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_MINUTES = 60 * 24  # 1 day for admin convenience
LEAD_STATUSES = {"new", "contacted", "converted"}


def get_jwt_secret() -> str:
    return os.environ["JWT_SECRET"]


# ---------- Pydantic helpers ----------
def _validate_object_id(v: Any) -> str:
    if isinstance(v, ObjectId):
        return str(v)
    if isinstance(v, str):
        return v
    raise ValueError("Invalid ObjectId")


PyObjectId = Annotated[str, BeforeValidator(_validate_object_id)]


# ---------- Auth helpers ----------
def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_MINUTES),
        "type": "access",
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
        "type": "refresh",
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


def set_auth_cookies(response: Response, access_token: str, refresh_token: str) -> None:
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=True,
        samesite="none",
        max_age=ACCESS_TOKEN_MINUTES * 60,
        path="/",
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=True,
        samesite="none",
        max_age=7 * 24 * 60 * 60,
        path="/",
    )


def clear_auth_cookies(response: Response) -> None:
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["id"] = str(user["_id"])
        user.pop("_id", None)
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


# ---------- Models ----------
class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    email: EmailStr
    name: str
    role: str


class LeadCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=40)
    company: Optional[str] = Field(default=None, max_length=120)
    service: Optional[str] = Field(default=None, max_length=120)
    budget: Optional[str] = Field(default=None, max_length=80)
    message: str = Field(min_length=1, max_length=4000)


class LeadStatusUpdate(BaseModel):
    status: str

    model_config = ConfigDict(json_schema_extra={"example": {"status": "contacted"}})


class NoteCreate(BaseModel):
    body: str = Field(min_length=1, max_length=2000)


class Note(BaseModel):
    id: str
    body: str
    author: str
    created_at: str


class Lead(BaseModel):
    id: str
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    service: Optional[str] = None
    budget: Optional[str] = None
    message: str
    status: str
    notes: List[Note] = []
    created_at: str
    updated_at: str


def lead_doc_to_model(doc: dict) -> Lead:
    return Lead(
        id=str(doc["_id"]),
        name=doc.get("name", ""),
        email=doc.get("email", ""),
        phone=doc.get("phone"),
        company=doc.get("company"),
        service=doc.get("service"),
        budget=doc.get("budget"),
        message=doc.get("message", ""),
        status=doc.get("status", "new"),
        notes=[
            Note(
                id=n.get("id", str(uuid.uuid4())),
                body=n.get("body", ""),
                author=n.get("author", ""),
                created_at=n.get("created_at", ""),
            )
            for n in doc.get("notes", [])
        ],
        created_at=doc.get("created_at", ""),
        updated_at=doc.get("updated_at", ""),
    )


# ---------- App ----------
app = FastAPI(title="Luma Studio API")
api_router = APIRouter(prefix="/api")


# ---------- Routes: Health ----------
@api_router.get("/")
async def root():
    return {"message": "Luma Studio API", "status": "ok"}


# ---------- Routes: Auth ----------
@api_router.post("/auth/login", response_model=UserOut)
async def login(payload: LoginRequest, response: Response):
    email = payload.email.lower()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    user_id = str(user["_id"])
    access = create_access_token(user_id, email)
    refresh = create_refresh_token(user_id)
    set_auth_cookies(response, access, refresh)
    return UserOut(id=user_id, email=email, name=user.get("name", "Admin"), role=user.get("role", "admin"))


@api_router.post("/auth/logout")
async def logout(response: Response, user=Depends(get_current_user)):
    clear_auth_cookies(response)
    return {"success": True}


@api_router.get("/auth/me", response_model=UserOut)
async def me(user=Depends(get_current_user)):
    return UserOut(id=user["id"], email=user["email"], name=user.get("name", "Admin"), role=user.get("role", "admin"))


@api_router.post("/auth/refresh")
async def refresh_token_endpoint(request: Request, response: Response):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(status_code=401, detail="No refresh token")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        access = create_access_token(str(user["_id"]), user["email"])
        response.set_cookie(
            key="access_token",
            value=access,
            httponly=True,
            secure=True,
            samesite="none",
            max_age=ACCESS_TOKEN_MINUTES * 60,
            path="/",
        )
        return {"success": True}
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid refresh token")


# ---------- Routes: Leads (Public Create) ----------
@api_router.post("/leads", response_model=Lead, status_code=201)
async def create_lead(payload: LeadCreate):
    now = datetime.now(timezone.utc).isoformat()
    doc = {
        "name": payload.name.strip(),
        "email": payload.email.lower().strip(),
        "phone": (payload.phone or "").strip() or None,
        "company": (payload.company or "").strip() or None,
        "service": (payload.service or "").strip() or None,
        "budget": (payload.budget or "").strip() or None,
        "message": payload.message.strip(),
        "status": "new",
        "notes": [],
        "created_at": now,
        "updated_at": now,
    }
    result = await db.leads.insert_one(doc)
    doc["_id"] = result.inserted_id
    return lead_doc_to_model(doc)


# ---------- Routes: Leads (Admin) ----------
@api_router.get("/leads", response_model=List[Lead])
async def list_leads(
    user=Depends(get_current_user),
    status: Optional[str] = Query(default=None),
    q: Optional[str] = Query(default=None),
):
    query: dict = {}
    if status and status.lower() in LEAD_STATUSES:
        query["status"] = status.lower()
    if q:
        regex = {"$regex": q, "$options": "i"}
        query["$or"] = [
            {"name": regex},
            {"email": regex},
            {"company": regex},
            {"service": regex},
            {"message": regex},
        ]
    cursor = db.leads.find(query).sort("created_at", -1)
    docs = await cursor.to_list(length=1000)
    return [lead_doc_to_model(d) for d in docs]


@api_router.get("/leads/stats")
async def lead_stats(user=Depends(get_current_user)):
    pipeline = [{"$group": {"_id": "$status", "count": {"$sum": 1}}}]
    agg = await db.leads.aggregate(pipeline).to_list(length=10)
    counts = {row["_id"]: row["count"] for row in agg}
    total = sum(counts.values())
    week_ago = (datetime.now(timezone.utc) - timedelta(days=7)).isoformat()
    this_week = await db.leads.count_documents({"created_at": {"$gte": week_ago}})
    converted = counts.get("converted", 0)
    conversion_rate = round((converted / total) * 100, 1) if total else 0.0
    return {
        "total": total,
        "new": counts.get("new", 0),
        "contacted": counts.get("contacted", 0),
        "converted": converted,
        "this_week": this_week,
        "conversion_rate": conversion_rate,
    }


@api_router.get("/leads/{lead_id}", response_model=Lead)
async def get_lead(lead_id: str, user=Depends(get_current_user)):
    try:
        oid = ObjectId(lead_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid lead id")
    doc = await db.leads.find_one({"_id": oid})
    if not doc:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead_doc_to_model(doc)


@api_router.patch("/leads/{lead_id}/status", response_model=Lead)
async def update_status(lead_id: str, payload: LeadStatusUpdate, user=Depends(get_current_user)):
    status_val = payload.status.lower().strip()
    if status_val not in LEAD_STATUSES:
        raise HTTPException(status_code=400, detail=f"status must be one of {sorted(LEAD_STATUSES)}")
    try:
        oid = ObjectId(lead_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid lead id")
    now = datetime.now(timezone.utc).isoformat()
    result = await db.leads.find_one_and_update(
        {"_id": oid},
        {"$set": {"status": status_val, "updated_at": now}},
        return_document=True,
    )
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead_doc_to_model(result)


@api_router.delete("/leads/{lead_id}")
async def delete_lead(lead_id: str, user=Depends(get_current_user)):
    try:
        oid = ObjectId(lead_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid lead id")
    result = await db.leads.delete_one({"_id": oid})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"success": True}


@api_router.post("/leads/{lead_id}/notes", response_model=Lead)
async def add_note(lead_id: str, payload: NoteCreate, user=Depends(get_current_user)):
    try:
        oid = ObjectId(lead_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid lead id")
    note = {
        "id": str(uuid.uuid4()),
        "body": payload.body.strip(),
        "author": user.get("name") or user.get("email", "Admin"),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    result = await db.leads.find_one_and_update(
        {"_id": oid},
        {
            "$push": {"notes": note},
            "$set": {"updated_at": datetime.now(timezone.utc).isoformat()},
        },
        return_document=True,
    )
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead_doc_to_model(result)


@api_router.delete("/leads/{lead_id}/notes/{note_id}", response_model=Lead)
async def delete_note(lead_id: str, note_id: str, user=Depends(get_current_user)):
    try:
        oid = ObjectId(lead_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid lead id")
    result = await db.leads.find_one_and_update(
        {"_id": oid},
        {
            "$pull": {"notes": {"id": note_id}},
            "$set": {"updated_at": datetime.now(timezone.utc).isoformat()},
        },
        return_document=True,
    )
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead_doc_to_model(result)


# ---------- Startup ----------
async def seed_admin():
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@example.com").lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "admin123")
    admin_name = os.environ.get("ADMIN_NAME", "Admin")
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one(
            {
                "email": admin_email,
                "password_hash": hash_password(admin_password),
                "name": admin_name,
                "role": "admin",
                "created_at": datetime.now(timezone.utc).isoformat(),
            }
        )
        logger.info(f"Seeded admin user: {admin_email}")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password), "name": admin_name}},
        )
        logger.info("Admin password rotated from env")


@app.on_event("startup")
async def on_startup():
    await db.users.create_index("email", unique=True)
    await db.leads.create_index("created_at")
    await db.leads.create_index("status")
    await seed_admin()


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()


# ---------- Include router + CORS ----------
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)
