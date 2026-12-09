// frontend/src/app/api.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://medicare-app-zzys.onrender.com/api";

export const loginUser = async (username: string, password: string) => {
  const response = await fetch(`${API_URL}/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Invalid username or password");
  }

  const data = await response.json();
  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);
  return data;
};