import api from "./api";

export const getTasks = async (projectId: number) => {
  const res = await api.get(`/projects/${projectId}/tasks`);
  return res.data;
};

export const createTask = async (
  projectId: number,
  data: { title: string; description: string; status: 0 }
) => {
  const res = await api.post(`/projects/${projectId}/tasks`, data);
  return res.data;
};

export const deleteTask = async (projectId: number, taskId: number) => {
  await api.delete(`/projects/${projectId}/tasks/${taskId}`);
};
