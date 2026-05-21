import { useState } from "react";
import "./App.css";
import ToDoList from "./List/ToDoList.jsx";

function App() {
  return (
    <>
      <h1 className="text-center mt-5" style={{ fontWeight: "500" }}>
        Vítejte v mé ToDo List aplikaci!
      </h1>
      <div className="container">
        <div className="row">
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
    </>
  );
}

export default App;
