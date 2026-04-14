import { useReducer } from "react";
import "./App.css";
import AddTask from "./components/addTask.jsx";
import ListTask from "./components/listTask.jsx";

const initialState = {
  tasks: [
    { id: 1, description: "Faire les courses", isDone: false },
    { id: 2, description: "Aller à la salle de sport", isDone: true },
    { id: 3, description: "Lire un livre", isDone: true },
  ],
  filter: "all",
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: Date.now(),
            description: action.payload,
            isDone: false,
          },
        ],
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload ? { ...task, isDone: !task.isDone } : task
        ),
      };
    case "EDIT_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, description: action.payload.description }
            : task
        ),
      };
    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload,
      };
    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const handleAddTask = (description) => {
    dispatch({ type: "ADD_TASK", payload: description });
  };

  const handleDeleteTask = (id) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  const handleToggleTask = (id) => {
    dispatch({ type: "TOGGLE_TASK", payload: id });
  };

  const handleEditTask = (id, description) => {
    dispatch({
      type: "EDIT_TASK",
      payload: { id, description },
    });
  };

  const filteredTasks = state.tasks.filter((task) => {
    if (state.filter === "done") {
      return task.isDone;
    }
    if (state.filter === "not-done") {
      return !task.isDone;
    }
    return true;
  });

  return (
    <div className="App">
      <header className="App-header">
        <h1>Gestionnaire de taches</h1>
        <AddTask onAddTask={handleAddTask} />

        <div>
          <button type="button" onClick={() => dispatch({ type: "SET_FILTER", payload: "all" })}>Toutes</button>
          <button type="button" onClick={() => dispatch({ type: "SET_FILTER", payload: "done" })}>Faites</button>
          <button type="button" onClick={() => dispatch({ type: "SET_FILTER", payload: "not-done" })}>Pas faites</button>
        </div>

        <ListTask
          tasks={filteredTasks}
          onDeleteTask={handleDeleteTask}
          onToggleTask={handleToggleTask}
          onEditTask={handleEditTask}
        />
      </header>
    </div>
  );
}

export default App;