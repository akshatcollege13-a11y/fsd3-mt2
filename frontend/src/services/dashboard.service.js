const API_BASE =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5000/api";

// Fetch dashboard statistics, category breakdown, and recent complaints
export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE}/dashboard`);
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      data?.message || `Failed to load dashboard (${response.status})`
    );
  }
  return data;
};
