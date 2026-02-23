
from typing import Optional, List
from bson import ObjectId
from .database import requests_collection, users_collection
from .schemas import serialize_request, serialize_user

COST_THRESHOLD = 50000.0


def create_request(data: dict) -> dict:
    result = requests_collection.insert_one(data)
    new_item = requests_collection.find_one({"_id": result.inserted_id})
    return serialize_request(new_item)

def get_all_requests() -> List[dict]:
    items = requests_collection.find().sort("_id", -1)
    return [serialize_request(i) for i in items]

def get_requests_by_email(email: str) -> List[dict]:
    items = requests_collection.find({"engineer_email": email}).sort("_id", -1)
    return [serialize_request(i) for i in items]

def approve_request(request_id: ObjectId, decision) -> Optional[bool]:
    item = requests_collection.find_one({"_id": request_id})
    if item is None:
        return None
    status = "APPROVED" if decision.approved else "REJECTED"
    requests_collection.update_one({"_id": request_id}, {"$set": {"status": status}})
    return True

def validate_cost(cost: float) -> bool:
    return cost <= COST_THRESHOLD


def create_user(data: dict) -> dict:
    existing = users_collection.find_one({"email": data["email"]})
    if existing:
        raise ValueError("Email already registered.")
    result = users_collection.insert_one(data)
    new_item = users_collection.find_one({"_id": result.inserted_id})
    return serialize_user(new_item)

def get_user_by_email(email: str) -> Optional[dict]:
    user = users_collection.find_one({"email": email})
    return user

def login_engineer(email: str, password: str) -> Optional[dict]:
    user = users_collection.find_one({"email": email, "password": password, "role": "ENGINEER"})
    if not user:
        return None
    return serialize_user(user)

def login_admin(email: str, password: str, secret: str) -> Optional[dict]:
    user = users_collection.find_one({
        "email": email,
        "password": password,
        "role": "ADMIN",
        "secret": secret
    })
    if not user:
        return None
    return serialize_user(user)

def set_role_and_secret(email: str, role: str, secret: Optional[str]) -> Optional[dict]:
    update_doc = {"role": role}
    if role == "ADMIN":
        update_doc["secret"] = secret or ""
    else:
        update_doc["secret"] = None
    res = users_collection.update_one({"email": email}, {"$set": update_doc})
    if res.matched_count == 0:
        return None
    user = users_collection.find_one({"email": email})
    return serialize_user(user)
