
from fastapi import APIRouter, HTTPException, Query
from bson import ObjectId
from .models import (
    ResourceRequest, ApprovalDecision,
    UserCreate, LoginEngineer, LoginAdmin, RoleUpdate
)
from .crud import (
    create_request, get_all_requests, get_requests_by_email,
    approve_request, validate_cost,
    create_user, login_engineer, login_admin, set_role_and_secret
)

router = APIRouter()

@router.post("/submit")
def submit_request(data: ResourceRequest):
    if data.estimated_cost < 0:
        raise HTTPException(status_code=400, detail="Estimated cost must be non-negative.")
    if not validate_cost(data.estimated_cost):
        raise HTTPException(status_code=400, detail="Cost exceeds allowed limit (<= 500).")
    return create_request(data.dict())

@router.get("/requests")
def list_requests(email: str | None = Query(default=None)):
    if email:
        return get_requests_by_email(email)
    return get_all_requests()

@router.post("/approve/{request_id}")
def approve(request_id: str, decision: ApprovalDecision):
    try:
        oid = ObjectId(request_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid request id.")
    result = approve_request(oid, decision)
    if result is None:
        raise HTTPException(status_code=404, detail="Request not found.")
    return {"message": "Decision saved"}


@router.post("/auth/register")
def register(user: UserCreate):
    try:
        created = create_user(user.dict())
        return created
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))

@router.post("/auth/login/engineer")
def login_as_engineer(body: LoginEngineer):
    u = login_engineer(body.email, body.password)
    if not u:
        raise HTTPException(status_code=401, detail="Invalid credentials or role.")
    return u

@router.post("/auth/login/admin")
def login_as_admin(body: LoginAdmin):
    u = login_admin(body.email, body.password, body.secret)
    if not u:
        raise HTTPException(status_code=401, detail="Invalid credentials, role, or secret.")
    return u

@router.post("/users/set-role")
def set_role(body: RoleUpdate):
    updated = set_role_and_secret(body.email, body.role, body.secret)
    if not updated:
        raise HTTPException(status_code=404, detail="User not found.")
    return updated

