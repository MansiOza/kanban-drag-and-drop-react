import { useState } from "react";
import "./App.css";

const initialData = {
  todo: [
    { id: 1, text: "Design landing page" },
    { id: 2, text: "Create React components" },
  ],
  progress: [
    { id: 3, text: "Build theme switcher" },
  ],
  done: [
    { id: 4, text: "Setup Vite project" },
  ],
};

export default function App() {
  const [boards, setBoards] = useState(initialData);

  const onDragStart = (e, item, sourceCol) => {
    e.dataTransfer.setData(
      "task",
      JSON.stringify({ item, sourceCol })
    );
  };

  const onDrop = (e, targetCol) => {
    e.preventDefault();

    const data = JSON.parse(e.dataTransfer.getData("task"));
    const { item, sourceCol } = data;

    if (sourceCol === targetCol) return;

    const updatedBoards = { ...boards };

    updatedBoards[sourceCol] = updatedBoards[sourceCol].filter(
      (task) => task.id !== item.id
    );

    updatedBoards[targetCol] = [
      ...updatedBoards[targetCol],
      item,
    ];

    setBoards(updatedBoards);
  };

  return (
    <div className="app">
      <h1 className="title">React Drag & Drop Board</h1>

      <div className="boardContainer">
        {Object.entries(boards).map(([column, tasks]) => (
          <div
            key={column}
            className="column"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onDrop(e, column)}
          >
            <div className="columnHeader">
              <h2>{column}</h2>
              <span>{tasks.length}</span>
            </div>

            <div className="taskContainer">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="task"
                  draggable
                  onDragStart={(e) =>
                    onDragStart(e, task, column)
                  }
                >
                  {task.text}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}