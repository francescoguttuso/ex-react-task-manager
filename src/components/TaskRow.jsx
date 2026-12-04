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
      <td>{task.createdAt}</td>
    </tr>
  );
}

export default memo(TaskRow);
