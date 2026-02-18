import { useState } from 'react';

const TaskItem = ({ task, onToggle, onDelete, onUpdate }) => {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description || '');
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!title.trim()) return;
        setLoading(true);
        try {
            await onUpdate(task._id, { title: title.trim(), description: description.trim(), completed: task.completed });
            setEditing(false);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setTitle(task.title);
        setDescription(task.description || '');
        setEditing(false);
    };

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            {editing ? (
                <div className="task-edit">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        maxLength={200}
                        autoFocus
                    />
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={2}
                        maxLength={1000}
                        placeholder="Description (optionnel)"
                    />
                    <div className="task-actions">
                        <button className="btn btn-success" onClick={handleSave} disabled={loading || !title.trim()}>
                            {loading ? '...' : '✓ Sauvegarder'}
                        </button>
                        <button className="btn btn-ghost" onClick={handleCancel}>
                            Annuler
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="task-left">
                        <button
                            className={`checkbox ${task.completed ? 'checked' : ''}`}
                            onClick={() => onToggle(task._id)}
                            aria-label="Toggle task"
                        >
                            {task.completed && '✓'}
                        </button>
                        <div className="task-content">
                            <span className="task-title">{task.title}</span>
                            {task.description && <span className="task-desc">{task.description}</span>}
                        </div>
                    </div>
                    <div className="task-actions">
                        <button className="btn btn-ghost" onClick={() => setEditing(true)} aria-label="Edit task">
                            ✏️
                        </button>
                        <button className="btn btn-danger" onClick={() => onDelete(task._id)} aria-label="Delete task">
                            🗑️
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default TaskItem;
