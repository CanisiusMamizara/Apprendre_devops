const express = require('express');
const router = express.Router();
const {
    getTasks,
    createTask,
    updateTask,
    toggleTask,
    deleteTask,
} = require('../controllers/taskController');
const validate = require('../middleware/validate');

router.get('/', getTasks);
router.post('/', validate, createTask);
router.put('/:id', validate, updateTask);
router.patch('/:id/toggle', toggleTask);
router.delete('/:id', deleteTask);

module.exports = router;
