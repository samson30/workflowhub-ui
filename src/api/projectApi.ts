import { getToken } from "../utils/auth";

const API_URL = "http://localhost:5296/api";

export const getProjects = async () => {
  const res = await fetch(`${API_URL}/projects`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  if (!res.ok) throw new Error("Failed to load projects");
  return res.json();
};

export const getProjectById = async (projectId: number) => {
  const res = await fetch(`${API_URL}/projects/${projectId}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  if (!res.ok) throw new Error("Project not found");
  return res.json();
};

export const createProject = async (name: string) => {
  const res = await fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify({
      name,
      description: "",
      status: "Active"
    })
  });

  if (!res.ok) throw new Error("Failed to create project");
  return res.json();
};
