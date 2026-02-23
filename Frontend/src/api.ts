
const API_URL = "http://localhost:8080";

async function handle(res: Response) {
  const contentType = res.headers.get("content-type");
  const body = contentType && contentType.includes("application/json") ? await res.json() : null;
  if (!res.ok) {
    const msg = body?.detail || "Request failed";
    throw new Error(msg);
  }
  return body;
}

export type Role = "ENGINEER" | "ADMIN";

export type RequestItem = {
  id: string;
  engineer_name: string;
  engineer_email: string;
  resource_type: string;
  estimated_cost: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
};

export async function registerUser(data: { full_name: string; email: string; password: string }) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, role: "ENGINEER", secret: null }),
  });
  return handle(res);
}

export async function loginEngineer(data: { email: string; password: string }) {
  const res = await fetch(`${API_URL}/auth/login/engineer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role: "ENGINEER", ...data }),
  });
  return handle(res);
}

export async function loginAdmin(data: { email: string; password: string; secret: string }) {
  const res = await fetch(`${API_URL}/auth/login/admin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role: "ADMIN", ...data }),
  });
  return handle(res);
}

export async function setUserRole(body: { email: string; role: Role; secret?: string | null }) {
  const res = await fetch(`${API_URL}/users/set-role`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handle(res);
}

export async function submitRequest(data: {
  engineer_name: string;
  engineer_email: string;
  resource_type: string;
  estimated_cost: number;
}) {
  const res = await fetch(`${API_URL}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handle(res);
}

export async function getRequests(email?: string) {
  const url = email ? `${API_URL}/requests?email=${encodeURIComponent(email)}` : `${API_URL}/requests`;
  const res = await fetch(url);
  return handle(res);
}

export async function approveRequest(id: string, body: { approved: boolean }) {
  const res = await fetch(`${API_URL}/approve/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handle(res);
}
