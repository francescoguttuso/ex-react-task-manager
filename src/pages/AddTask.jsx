import { useState, useRef, useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

function AddTask() {
  const [title, setTitle] = useState("");
  const descriptionRef = useRef(null);
  const statusRef = useRef(null);

  const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

  const { addTask } = useContext(GlobalContext);

  async function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() === "") {
      console.log("Campo vuoto");
      return;
    }
    console.log("Titolo valido");
    const characters = title.split("");
    const hasSymbols = characters.some((char) => symbols.includes(char));
    if (hasSymbols) {
      console.log("Errore: caratteri non validi");
      return;
    }
    const description = descriptionRef.current.value;
    const status = statusRef.current.value;
    const task = { title, description, status };
    console.log(task);

    try {
      await addTask(task);
      alert("Task aggiunto con successo!");
      setTitle("");
      descriptionRef.current.value = "";
      statusRef.current.value = "To do";
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Aggiungi task</h1>
      <label htmlFor="title">title</label>
      <input
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label htmlFor="status">Stato</label>

      <select id="status" ref={statusRef} defaultValue="To do">
        <option value="To do">To do</option>
        <option value="Doing">Doing</option>
        <option value="Done">Done</option>
      </select>

      <label htmlFor="description">Descrizione</label>
      <textarea id="description" ref={descriptionRef} />
      <button type="submit">Aggiungi task</button>
    </form>
  );
}

export default AddTask;
