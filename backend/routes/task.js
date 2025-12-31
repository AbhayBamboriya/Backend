const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createTask, getTasks, updateTask, deleteTask } = require('../controller/taskController');
const { validateTask } = require('../middleware/validator');

router.route('/')
    .post(auth(), validateTask, createTask)
    .get(auth(), getTasks);

router.route('/:id')
    .put(auth(), updateTask)
    .delete(auth(), deleteTask);

module.exports = router;