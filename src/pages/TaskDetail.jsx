import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { GlobalContext } from "../context/GlobalContext";
import Modal from "../components/Modal";
import EditTaskModal from "../components/EditTaskModal";

function TaskDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { tasks, removeTask, updateTask } = useContext(GlobalContext);
  const task = tasks.find((task) => task.id === Number(id));

  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  async function handleDelete() {
    try {
      await removeTask(task.id);
      alert("Task cancellato con successo");
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  }

  async function handleSave(updatedTask) {
    try {
      await updateTask(updatedTask);
      alert("Task modificato con successo");
      setShowEditModal(false);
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
          <button onClick={() => setShowModal(true)}>Elimina Task</button>
          <button onClick={() => setShowEditModal(true)}>Modifica Task</button>
          <Modal
            show={showModal}
            title="Conferma Eliminazione"
            content="Sei sicuro di voler eliminare questo task?"
            onClose={() => setShowModal(false)}
            onConfirm={handleDelete}
            confirmText="Conferma"
          />
          <EditTaskModal
            show={showEditModal}
            onClose={() => setShowEditModal(false)}
            task={task}
            onSave={handleSave}
          />
        </div>
      ) : (
        <p>Task non trovato</p>
      )}
    </div>
  );
}

export default TaskDetail;
