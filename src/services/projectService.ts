import { api } from "./api";

export async function getProjects() {
   return await api.get("/projects");

}

export async function createProject(project: {
  name: string;
  description: string;
}) {
  return await api.post("/projects", project);
}
