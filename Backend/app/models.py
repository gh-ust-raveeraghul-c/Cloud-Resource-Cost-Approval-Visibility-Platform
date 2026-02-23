
from typing import Optional, Literal
from pydantic import BaseModel, EmailStr, Field


class ResourceRequest(BaseModel):
    engineer_name: str
    engineer_email: EmailStr
    resource_type: str
    estimated_cost: float
    status: str = "PENDING"


class ApprovalDecision(BaseModel):
    approved: bool
    comment: Optional[str] = None


Role = Literal["ENGINEER", "ADMIN"]

class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str  
    role: Role = "ENGINEER"
    secret: Optional[str] = None  


class LoginEngineer(BaseModel):
    role: Literal["ENGINEER"] = Field(default="ENGINEER")
    email: EmailStr
    password: str


class LoginAdmin(BaseModel):
    role: Literal["ADMIN"] = Field(default="ADMIN")
    email: EmailStr
    password: str
    secret: str


class RoleUpdate(BaseModel):
    email: EmailStr
    role: Role
    secret: Optional[str] = None  