const Task = require('../model/Task');


exports.createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        const newTask = new Task({ 
            title, 
            description, 
            status: status || 'pending', 
            user: req.user.id 
        });

        const savedTask = await newTask.save();
        
        res.status(201).json(savedTask); 
    } catch (err) {
        res.status(400).json({ 
            msg: 'Task creation failed', 
            error: err.message 
        });
    }
};
exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id });
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        
        const task = await Task.findByIdAndUpdate(
            req.params.id, 
            { title, description, status }, 
            { new: true, runValidators: true }
        );

        if (!task) return res.status(404).json({ msg: 'Task not found' });

        res.status(200).json(task);
    } catch (err) {
        res.status(500).json({ msg: 'Server Error', error: err.message });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        console.log('sksfk');
        
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ msg: 'Task not found' });
        
        await task.deleteOne();
        res.status(200).json({ msg: 'Task removed successfully' });
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};