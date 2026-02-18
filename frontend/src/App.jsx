import { useState, useEffect, useCallback } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import { fetchTasks, createTask, updateTask, toggleTask, deleteTask } from './api/tasks';

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadTasks = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const data = await fetchTasks(filter);
            setTasks(data);
        } catch (err) {
            setError('Impossible de charger les tâches. Vérifiez la connexion au serveur.');
        } finally {
            setLoading(false);
        }
    }, [filter]);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const handleAdd = async (data) => {
        const task = await createTask(data);
        if (filter === 'all' || filter === 'active') {
            setTasks((prev) => [task, ...prev]);
        }
    };

    const handleToggle = async (id) => {
        const updated = await toggleTask(id);
        if (filter === 'all') {
            setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
        } else {
            setTasks((prev) => prev.filter((t) => t._id !== id));
        }
    };

    const handleDelete = async (id) => {
        await deleteTask(id);
        setTasks((prev) => prev.filter((t) => t._id !== id));
    };

    const handleUpdate = async (id, data) => {
        const updated = await updateTask(id, data);
        setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    };

    const counts = {
        all: tasks.length,
        active: tasks.filter((t) => !t.completed).length,
        completed: tasks.filter((t) => t.completed).length,
    };

    // When filter changes, counts reset from API — use a local pre-filter count
    const allTasksCount = {
        all: filter === 'all' ? tasks.length : '...',
        active: filter === 'active' ? tasks.length : '...',
        completed: filter === 'completed' ? tasks.length : '...',
    };

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-content">
                    <h1>✅ To-Do List</h1>
                    <p className="subtitle">Gérez vos tâches efficacement</p>
                </div>
            </header>

            <main className="app-main">
                <TaskForm onAdd={handleAdd} />

                <section className="tasks-section">
                    <FilterBar current={filter} onChange={setFilter} counts={counts} />

                    {error && (
                        <div className="alert alert-error">
                            ⚠️ {error}
                            <button className="btn btn-ghost btn-sm" onClick={loadTasks}>Réessayer</button>
                        </div>
                    )}

                    <TaskList
                        tasks={tasks}
                        onToggle={handleToggle}
                        onDelete={handleDelete}
                        onUpdate={handleUpdate}
                        loading={loading}
                    />
                </section>
            </main>
        </div>
    );
}

export default App;
