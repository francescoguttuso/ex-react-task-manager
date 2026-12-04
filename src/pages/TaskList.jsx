import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

function TaskList() {
  const { tasks } = useContext(GlobalContext);
  return (
    <table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>Stato</th>
          <th>Data di Creazione</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((task) => (
          <tr key={task.id}>
            <td>{task.title}</td>
            <td>{task.status}</td>
            <td>{task.createdAt}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TaskList;
