import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Task Manager</h2>
      <NavLink to="/">Lista dei Task</NavLink>
      <NavLink to="/add-task">Aggiungi dei Task</NavLink>
    </nav>
  );
}

export default Navbar;
