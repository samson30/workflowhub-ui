import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import CreateProject from "./CreateProject";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


type Project = {
  id: number;
  name: string;
  description: string;
  status: number;
};

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState("");
const navigate = useNavigate();

  const loadProjects = () => {
    getProjects()
      .then(setProjects)
      .catch(() => setError("Failed to load projects"));
  };

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Projects</h2>

      <CreateProject onCreated={loadProjects} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {projects.length === 0 ? (
        <p>No projects yet</p>
      ) : (
        <ul>
          {projects.map((p) => (
           <li key={p.id}>
  <button
    onClick={() => navigate(`/projects/${p.id}`)}
    style={{ cursor: "pointer" }}
  >
    <strong>{p.name}</strong>
  </button>
  {" "}– {p.description}
</li>

          ))}
        </ul>
      )}
    </div>
  );
}
