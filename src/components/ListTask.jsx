import Task from "./Task.jsx";

const ListTask = ({ tasks, onDeleteTask, onToggleTask, onEditTask }) => {
    return (
        <div>
            <h2>Liste des taches</h2>
            <ul>
                {tasks.map((task) => (
                    <Task
                        key={task.id}
                        task={task}
                        onDeleteTask={onDeleteTask}
                        onToggleTask={onToggleTask}
                        onEditTask={onEditTask}
                    />
                ))}
            </ul>
        </div>
    );
};

export default ListTask;