import { useState } from "react";

function ToDoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Buy groceries", completed: false },
    { id: 2, text: "Walk the dog", completed: false },
    { id: 3, text: "Read a book", completed: false },
  ]);

  const [text, setText] = useState("");
  const [nazev, setNazev] = useState("Moje úkoly");

  return (
    <div
      className="container mt-5"
      style={{
        maxWidth: "400px",
        backgroundColor: "#292524",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <input
        value={nazev}
        onChange={(e) => setNazev(e.target.value)}
        style={{
          color: "#fff8f0",
          fontWeight: "700",
          fontSize: "2rem",
          background: "transparent",
          border: "none",
          outline: "none",
          marginBottom: "1rem",
          width: "100%",
        }}
      />

      <div className="input-group mb-4">
        <input
          className="form-control"
          style={{
            backgroundColor: "#292524",
            color: "#fdba74",
            borderColor: "#44403c",
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && text !== "") {
              setTasks([
                ...tasks,
                { id: Date.now(), text: text, completed: false },
              ]);
              setText("");
            }
          }}
          placeholder="Nový úkol..."
        />
        <button
          className="btn btn-primary"
          style={{
            backgroundColor: "#f97316",
            color: "#ffcc96",
            border: "none",
          }}
          onClick={() => {
            if (text === "") return;
            setTasks([
              ...tasks,
              { id: Date.now(), text: text, completed: false },
            ]);
            setText("");
          }}
        >
          Přidat
        </button>
      </div>

      <ul className="list-group">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="list-group-item d-flex align-items-center gap-3"
            style={{
              backgroundColor: "#292524",
              border: "1px solid #44403c",
              color: "#f7a955",
            }}
          >
            <input
              type="checkbox"
              className="form-check-input"
              style={{ backgroundColor: "#443e3b", borderColor: "#f97316" }}
              checked={task.completed}
              onChange={() =>
                setTasks(
                  tasks.map((t) =>
                    t.id === task.id ? { ...t, completed: !t.completed } : t,
                  ),
                )
              }
            />

            <span
              className="flex-grow-1"
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                opacity: task.completed ? 0.5 : 1,
              }}
            >
              {task.text}
            </span>

            <button
              className="btn btn-sm btn-outline-danger"
              style={{
                backgroundColor: "#e51d3e",
                color: "#d3b0b6",
              }}
              onClick={() => setTasks(tasks.filter((t) => t.id !== task.id))}
            >
              Smazat
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-3 small" style={{ color: "#ba7f32" }}>
        {tasks.filter((t) => t.completed).length} z {tasks.length} hotovo
      </p>
    </div>
  );
}

export default ToDoList;
