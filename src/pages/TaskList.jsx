import { useContext, useState, useMemo, useCallback, useRef } from "react";
import { GlobalContext } from "../context/GlobalContext";
import TaskRow from "../components/TaskRow";

function debounce(callback, delay) {
  let timer;

  return (value) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(value);
    }, delay);
  };
}

function TaskList() {
  const { tasks } = useContext(GlobalContext);
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const timeoutRef = useRef(null);

  const debouncedSetSearchQuery = useCallback(
    debounce(setSearchQuery, 500),
    [],
  );

  const statusOrder = {
    "To do": 0,
    Doing: 1,
    Done: 2,
  };

  const sortedTasks = useMemo(() => {
    const filteredTasks = [...tasks].filter((task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    return [...filteredTasks].sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title) * sortOrder;
      }
      if (sortBy === "status") {
        return (statusOrder[a.status] - statusOrder[b.status]) * sortOrder;
      }
      if (sortBy === "createdAt") {
        return (
          (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) *
          sortOrder
        );
      }
    });
  }, [tasks, sortBy, sortOrder, searchQuery]);

  function handleSort(column) {
    if (column === sortBy) {
      setSortOrder((prevOrder) => -prevOrder);
    } else {
      setSortBy(column);
      setSortOrder(1);
    }
  }
  return (
    <div>
      <h1>Lista delle Task</h1>
      <input
        type="text"
        placeholder="Cerca un task..."
        onChange={(e) => debouncedSetSearchQuery(e.target.value)}
      ></input>
      <table>
        <thead>
          <tr>
            <th
              onClick={() => {
                handleSort("title");
              }}
            >
              Nome
            </th>
            <th
              onClick={() => {
                handleSort("status");
              }}
            >
              Stato
            </th>
            <th
              onClick={() => {
                handleSort("createdAt");
              }}
            >
              Data di Creazione
            </th>
          </tr>
        </thead>

        <tbody>
          {sortedTasks.map((task) => (
            <TaskRow key={task.id} task={task} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;
