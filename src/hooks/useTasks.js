import { useState, useEffect, useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

const { addTask } = useContext(GlobalContext);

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
  function removeTask() {}
  function updateTask() {}

  return { tasks, addTask, removeTask, updateTask };
}

export default useTasks;
