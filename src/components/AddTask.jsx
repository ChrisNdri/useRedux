import { useState } from "react";

const AddTask = ({ onAddTask }) => {
    const [description, setDescription] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        const value = description.trim();
        if (!value) {
            return;
        }
        onAddTask(value);
        setDescription("");
    };

    return (
        <div>
            <h2>Ajouter une tache</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Description de la tache"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />
                <button type="submit">Ajouter</button>
            </form>
        </div>
    );
};

export default AddTask;