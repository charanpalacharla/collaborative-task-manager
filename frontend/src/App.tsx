import { useEffect, useState } from "react";
import { socket } from "./socket";

type Task = {
  _id?: string;
  title: string;
  status: string;
  assignedTo?: string;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/tasks")
      .then((res) => res.json())
      .then((data: Task[]) => setTasks(data));

    socket.on("taskUpdated", (task: Task) => {
      setTasks((prev) => {
        const exists = prev.find((t) => t._id === task._id);
        if (exists) {
          return prev.map((t) => (t._id === task._id ? task : t));
        }
        return [...prev, task];
      });
    });

    return () => {
      socket.off("taskUpdated");
    };
  }, []);

  const addTask = async () => {
    await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "New Task",
        status: "To Do",
        assignedTo: "Team Member"
      })
    });
  };

  const markCompleted = async (id?: string) => {
    if (!id) return;

    await fetch(`http://localhost:5000/tasks/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Completed" })
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Collaborative Task Manager</h1>

      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title} - {task.status}
            {task.assignedTo && ` (Assigned to ${task.assignedTo}) `}
            <button onClick={() => markCompleted(task._id)}>
              Complete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
