import { useState } from "react";
import "./App.css";
import ToDoList from "./List/ToDoList.jsx";
import Footer from "./WebThings/Footer.jsx";
function App() {
  return (
    <>
      <header
        className="p-3 border-bottom"
        style={{ backgroundColor: "#f97316" }}
      >
        <h1
          className="text-center"
          style={{
            fontWeight: "800",
            marginTop: "30px",
            marginBottom: "30px",
            color: "#fff8f0",
          }}
        >
          Vítejte, jaké sou dnes plány!
        </h1>
      </header>

      <div className="container">
        <div className="row" style={{ rowGap: "40px" }}>
          <div className="col-6">
            <ToDoList />
          </div>
          <div className="col-6">
            <ToDoList />
          </div>
          <div className="col-6">
            <ToDoList />
          </div>
          <div className="col-6">
            <ToDoList />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;
