import { memo } from "react";

function TaskRow({ task }) {
  return (
    <tr>
      <td>{task.title}</td>
      <td
        className={
          task.status === "To do"
            ? "todo"
            : task.status === "Doing"
              ? "doing"
              : "done"
        }
      >
        {task.status}
      </td>
      <td>{new Date(task.createdAt).toLocaleDateString()}</td>
    </tr>
  );
}

export default memo(TaskRow);
