
from pymongo import MongoClient
import os

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
client = MongoClient(MONGO_URL)
db = client["cloud_cost_approval"]

# Collections
requests_collection = db["requests"]
users_collection = db["users"]
