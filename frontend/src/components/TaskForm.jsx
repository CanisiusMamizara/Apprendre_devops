import { useState } from 'react';

const TaskForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError('Le titre est requis');
            return;
        }
        setError('');
        setLoading(true);
        try {
            await onAdd({ title: title.trim(), description: description.trim() });
            setTitle('');
            setDescription('');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>Nouvelle tâche</h2>
            {error && <p className="form-error">{error}</p>}
            <div className="form-group">
                <input
                    id="task-title"
                    type="text"
                    placeholder="Titre de la tâche *"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={200}
                />
            </div>
            <div className="form-group">
                <textarea
                    id="task-description"
                    placeholder="Description (optionnel)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    maxLength={1000}
                />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Ajout...' : '+ Ajouter'}
            </button>
        </form>
    );
};

export default TaskForm;
