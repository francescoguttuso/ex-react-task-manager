import { useParams } from "react-router-dom";
import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

function TaskDetail() {
  const { id } = useParams();
  const { tasks } = useContext(GlobalContext);
  const task = tasks.find((task) => task.id === Number(id));

  function handleDelete() {
    console.log("Elimino task:", task.id);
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
