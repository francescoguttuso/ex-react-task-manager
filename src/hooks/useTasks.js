import { useState, useEffect } from "react";

function useTasks() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/tasks`)
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((error) => console.error(error));
  }, []);

  async function addTask(task) {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/tasks`, {
      method: "POST",
      body: JSON.stringify(task),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    if (data.success === true) {
      setTasks((prevTasks) => [...prevTasks, data.task]);
    } else {
      throw new Error(data.message);
    }
  }

  async function removeTask(taskId) {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/tasks/${taskId}`,
      {
        method: "DELETE",
      },
    );

    const data = await response.json();

    if (data.success === true) {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    } else {
      throw new Error(data.message);
    }
  }

  async function updateTask(updatedTask) {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/tasks/${updatedTask.id}`,
      {
        method: "PUT",
        body: JSON.stringify(updatedTask),
        headers: { "Content-Type": "application/json" },
      },
    );
    const data = await response.json();

    if (data.success === true) {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === updatedTask.id ? data.task : task,
        ),
      );
    } else {
      throw new Error(data.message);
    }
  }

  return { tasks, addTask, removeTask, updateTask };
}

export default useTasks;
