import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: "Учебная доска",
      description: "Доска для заданий и конспектов по React",
      createdAt: "2025-03-15",
    },
    {
      id: 2,
      title: "Личные задачи",
      description: "Планы и задачи на месяц",
      createdAt: "2025-03-20",
    },
    {
      id: 3,
      title: "Рабочие задачи",
      description: "Планы и задачи на неделю",
      createdAt: "2025-03-18",
    },
  ]);
  //Добавление доски
  const handleAddBoard = () => {
    const title = document.querySelector("#title").value;
    const description = document.querySelector("#description").value;
    const createdAt = document.querySelector("#createdAt").value;

    const newBoard = {
      id: Date.now(),
      title: title,
      description: description,
      createdAt: createdAt,
    };

    setBoards((prevBoards) => [...prevBoards, newBoard]);
    document.querySelector("#title").value = "";
    document.querySelector("#description").value = "";
    document.querySelector("#createdAt").value = "";
  };

  // Удаление доски
  const handleRemoveBoard = (idToRemove) => {
    setBoards(boards.filter((board) => board.id !== idToRemove));
  };

  return (
    <div>
      <h1>Мои доски</h1>
      <ul>
        {boards.map((board) => (
          <li key={board.id}>
            <h2>{board.title}</h2>
            <p>{board.description}</p>
            <p>Дата создания: {board.createdAt}</p>
            <button onClick={() => handleRemoveBoard(board.id)}>
              Удалить доску
            </button>
          </li>
        ))}
      </ul>
      <input type="text" placeholder="Ввести название" id="title" />
      <br />
      <input type="text" placeholder="Ввести описание" id="description" />
      <br />
      <input type="text" placeholder="Ввести дату создания" id="createdAt" />
      <br />
      <button onClick={handleAddBoard}>Добавить доску</button>
    </div>
  );
}

export default App;
