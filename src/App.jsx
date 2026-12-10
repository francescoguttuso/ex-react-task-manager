import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddTask from "./pages/AddTask";
import TaskList from "./pages/TaskList";
import Navbar from "./components/Navbar";
import "./App.css";
import GlobalContextPro
import TaskDetail from

function App() {
  return (
    <GlobalContextProvider>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path="/add-task" element={<AddTask />} />
          <Route path="/" element={<TaskList />} />
        </Routes>
      </BrowserRouter>
    </GlobalContextProvider>
  );
}

export default App;
