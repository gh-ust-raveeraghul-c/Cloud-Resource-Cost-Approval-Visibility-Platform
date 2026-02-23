
def serialize_request(item):
    return {
        "id": str(item.get("_id")),
        "engineer_name": item.get("engineer_name", ""),
        "engineer_email": item.get("engineer_email", ""),
        "resource_type": item.get("resource_type", ""),
        "estimated_cost": item.get("estimated_cost", 0),
        "status": item.get("status", "PENDING"),
    }



def serialize_user(item):
    return {
        "id": str(item["_id"]),
        "full_name": item["full_name"],
        "email": item["email"],
        "role": item.get("role", "ENGINEER"),
        "has_secret": bool(item.get("secret")),
    }
