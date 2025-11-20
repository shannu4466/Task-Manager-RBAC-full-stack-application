const { db, get, all, run } = require('../models');

const getTasks = (req, res) => {
    const { id: userId, role } = req.user;
    let query;
    let params = [];

    if (role === 'admin') {
        query = 'SELECT t.*, u.username AS createdByUsername FROM tasks t JOIN users u ON t.createdBy = u.id ORDER BY t.createdAt DESC';
    } else {
        query = 'SELECT * FROM tasks WHERE createdBy = ? ORDER BY createdAt DESC';
        params = [userId];
    }

    db.all(query, params, (err, tasks) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ message: 'Error retrieving tasks' });
        }
        res.json(tasks);
    });
};

const getTaskById = async (req, res) => {
    try {
        const task = await get('SELECT * FROM tasks WHERE id = ?', [req.params.id]);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        // Normal users can only see their tasks
        if (req.user.role !== "admin" && task.createdBy !== req.user.id) {
            return res.status(403).json({ message: "Not allowed to view this task" });
        }

        return res.json(task);
    } catch (err) {
        console.error("GET Task by ID error:", err);
        return res.status(500).json({ message: "Server error" });
    }
};


const createTask = (req, res) => {
    const { title, description, status } = req.body;
    const createdBy = req.user.id;
    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }

    db.run(
        'INSERT INTO tasks (title, description, status, createdBy) VALUES (?, ?, ?, ?)',
        [title, description, status || 'pending', createdBy],
        function (err) {
            if (err) {
                console.error(err.message);
                return res.status(500).json({ message: 'Error creating task' });
            }
            res.status(201).json({ id: this.lastID, title, description, status, createdBy });
        }
    );
};

const updateTask = (req, res) => {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const userId = req.user.id;
    const userRole = req.user.role;
    if (!title && !description && !status) {
        return res.status(400).json({ message: 'Provide fields to update' });
    }

    db.get('SELECT createdBy FROM tasks WHERE id = ?', [id], (err, task) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (!task) return res.status(404).json({ message: 'Task not found' });

        const isOwner = task.createdBy === userId;

        if (!isOwner && userRole !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to update this task' });
        }

        const updateQuery = 'UPDATE tasks SET title = COALESCE(?, title), description = COALESCE(?, description), status = COALESCE(?, status) WHERE id = ?';
        const params = [title, description, status, id];

        db.run(updateQuery, params, function (err) {
            if (err) {
                console.error(err.message);
                return res.status(500).json({ message: 'Error updating task' });
            }
            if (this.changes === 0) {
                return res.status(404).json({ message: 'Task not found or no changes made' });
            }
            res.json({ message: 'Task updated successfully' });
        });
    });
};

const deleteTask = (req, res) => {
    const { id } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;

    db.get('SELECT createdBy FROM tasks WHERE id = ?', [id], (err, task) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (!task) return res.status(404).json({ message: 'Task not found' });

        const isOwner = task.createdBy === userId;

        if (!isOwner && userRole !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to delete this task' });
        }

        db.run('DELETE FROM tasks WHERE id = ?', [id], function (err) {
            if (err) {
                console.error(err.message);
                return res.status(500).json({ message: 'Error deleting task' });
            }
            if (this.changes === 0) {
                return res.status(404).json({ message: 'Task not found' });
            }
            res.json({ message: 'Task deleted successfully' });
        });
    });
};

module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
};