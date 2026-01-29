import { useState } from "react";
import { createProject } from "../services/projectService";

export default function CreateProject({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await createProject({ name, description });
      setName("");
      setDescription("");
      onCreated();
    } catch {
      setError("Failed to create project");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>Create Project</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Project name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
      />
      <br />

      <button type="submit">Create</button>
    </form>
  );
}
