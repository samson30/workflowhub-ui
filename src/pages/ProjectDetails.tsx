import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTasks, createTask, deleteTask } from "../api/taskApi";

interface Task {
  id: number;
  title: string;
  description: string;
}

export default function ProjectDetails() {
  const { id } = useParams();
  const projectId = Number(id);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks(projectId);
      setTasks(data);
    } catch (err) {
      console.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async () => {
    if (!title.trim()) return;

    await createTask(projectId, { title, description, "status":0 });
    setTitle("");
    setDescription("");
    loadTasks();
  };

  const handleDelete = async (taskId: number) => {
    await deleteTask(projectId, taskId);
    loadTasks();
  };

  if (loading) return <p>Loading tasks...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tasks</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <br />
        <button onClick={handleCreateTask}>Add Task</button>
      </div>

      {tasks.length === 0 && <p>No tasks yet</p>}

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <strong>{task.title}</strong> — {task.description}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => handleDelete(task.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
