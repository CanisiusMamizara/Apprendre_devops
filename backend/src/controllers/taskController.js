const Task = require('../models/Task');

// GET /api/tasks
const getTasks = async (req, res, next) => {
    try {
        const { filter } = req.query;
        let query = {};

        if (filter === 'completed') query.completed = true;
        else if (filter === 'active') query.completed = false;

        const tasks = await Task.find(query).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (error) {
        next(error);
    }
};

// POST /api/tasks
const createTask = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        const task = await Task.create({ title, description });
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

// PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
    try {
        const { title, description, completed } = req.body;
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, completed },
            { new: true, runValidators: true }
        );
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.json(task);
    } catch (error) {
        next(error);
    }
};

// PATCH /api/tasks/:id/toggle
const toggleTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ error: 'Task not found' });
        task.completed = !task.completed;
        await task.save();
        res.json(task);
    } catch (error) {
        next(error);
    }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getTasks, createTask, updateTask, toggleTask, deleteTask };
