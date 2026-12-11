import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

function TaskDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { tasks, removeTask } = useContext(GlobalContext);
  const task = tasks.find((task) => task.id === Number(id));

  async function handleDelete() {
    try {
      await removeTask(task.id);
      alert("Task cancellato con successo");
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="task-detail-page">
      {task ? (
        <div className="task-detail-card">
          <h2>{task.title}</h2>
          <p>{task.description}</p>
          <p>{task.status}</p>
          <p>Data creazione:{new Date(task.createdAt).toLocaleDateString()}</p>
          <button onClick={handleDelete}>Elimina Task</button>
        </div>
      ) : (
        <p>Task non trovato</p>
      )}
    </div>
  );
}

export default TaskDetail;
