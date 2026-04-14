import { useEffect, useState } from "react";

const Task = ({ task, onDeleteTask, onToggleTask, onEditTask }) => {
	const [isEditing, setIsEditing] = useState(false);
	const [draftDescription, setDraftDescription] = useState(task.description);

	useEffect(() => {
		setDraftDescription(task.description);
	}, [task.description]);

	const handleSave = () => {
		const value = draftDescription.trim();
		if (!value) {
			return;
		}
		onEditTask(task.id, value);
		setIsEditing(false);
	};

	return (
		<li>
			{isEditing ? (
				<input
					type="text"
					value={draftDescription}
					onChange={(event) => setDraftDescription(event.target.value)}
				/>
			) : (
				<span>
					{task.description} - {task.isDone ? "Fait" : "Pas fait"}
				</span>
			)}

			<button type="button" onClick={() => onToggleTask(task.id)}>
				{task.isDone ? "Marquer pas fait" : "Marquer fait"}
			</button>

			{isEditing ? (
				<button type="button" onClick={handleSave}>
					Enregistrer
				</button>
			) : (
				<button type="button" onClick={() => setIsEditing(true)}>
					Modifier
				</button>
			)}

			<button type="button" onClick={() => onDeleteTask(task.id)}>
				Supprimer
			</button>
		</li>
	);
};

export default Task;
