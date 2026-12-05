import { useState, useEffect } from "react";

function useTasks() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/tasks`)
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((error) => console.error(error));
  }, []);

  function addTask() {}
  function removeTask() {}
  function updateTask() {}

  return { tasks, addTask, removeTask, updateTask };
}

export default useTasks;
