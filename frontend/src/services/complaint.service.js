const API_BASE =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5000/api";

const handleResponse = async (response) => {
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`);
  }
  return data;
};

export const CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other"
];

export const STATUSES = ["Pending", "In Progress", "Resolved"];

// Fetch all complaints with optional rollNumber search, category, and status filters
export const getComplaints = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.rollNumber?.trim()) {
    params.append("rollNumber", filters.rollNumber.trim());
  }
  if (filters.category && filters.category !== "All") {
    params.append("category", filters.category);
  }
  if (filters.status && filters.status !== "All") {
    params.append("status", filters.status);
  }

  const query = params.toString();
  const url = `${API_BASE}/complaints${query ? `?${query}` : ""}`;
  const response = await fetch(url);
  return handleResponse(response);
};

// Fetch a single complaint by MongoDB ObjectId
export const getComplaintById = async (id) => {
  const response = await fetch(`${API_BASE}/complaints/${id}`);
  return handleResponse(response);
};

// Submit a new complaint (status defaults to Pending on backend)
export const createComplaint = async (payload) => {
  const response = await fetch(`${API_BASE}/complaints`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return handleResponse(response);
};

// Update an existing complaint (status or details)
export const updateComplaint = async (id, payload) => {
  const response = await fetch(`${API_BASE}/complaints/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return handleResponse(response);
};

// Delete a complaint by ID
export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_BASE}/complaints/${id}`, {
    method: "DELETE"
  });
  return handleResponse(response);
};
