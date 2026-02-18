import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete, onUpdate, loading }) => {
    if (loading) {
        return (
            <div className="task-list-empty">
                <div className="spinner" />
                <p>Chargement...</p>
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="task-list-empty">
                <span className="empty-icon">📋</span>
                <p>Aucune tâche trouvée</p>
            </div>
        );
    }

    return (
        <ul className="task-list">
            {tasks.map((task) => (
                <li key={task._id}>
                    <TaskItem
                        task={task}
                        onToggle={onToggle}
                        onDelete={onDelete}
                        onUpdate={onUpdate}
                    />
                </li>
            ))}
        </ul>
    );
};

export default TaskList;
